// src/api/api.js
import axios from "axios";

// TheMealDB API Configuration (Free, no API key required)
const API_BASE_URL = "https://www.themealdb.com/api/json/v1/1";

console.log("✅ TheMealDB API configured (free, no API key required)");

// Cache configuration
const CACHE_DURATION = 1000 * 60 * 60 * 24; // 24 hour cache (longer to reduce API calls)
const CACHE_PREFIX = "recipe_cache_";

// Rate limiting configuration
const MAX_REQUESTS_PER_MINUTE = 5; // Limit to 5 requests per minute
const REQUEST_WINDOW = 60000; // 1 minute window
const MAX_CONCURRENT_REQUESTS = 2; // Max 2 simultaneous requests

// Request tracking
let activeRequests = 0;
let requestHistory = [];
let pendingFunctionCalls = new Map(); // For function-level deduplication

// Clean up old request history
const cleanupRequestHistory = () => {
  const now = Date.now();
  requestHistory = requestHistory.filter(timestamp => now - timestamp < REQUEST_WINDOW);
};

// Check if we can make a request (rate limiting)
const canMakeRequest = () => {
  cleanupRequestHistory();
  return requestHistory.length < MAX_REQUESTS_PER_MINUTE;
};

// Add request to history
const addRequestToHistory = () => {
  requestHistory.push(Date.now());
  cleanupRequestHistory();
};

// Request deduplication - prevent duplicate requests
const getRequestKey = (url, params) => {
  const sortedParams = Object.keys(params || {})
    .sort()
    .map(key => `${key}=${params[key]}`)
    .join('&');
  return `${url}?${sortedParams}`;
};

// Cache helper functions
const getCacheKey = (type, params) => {
  const key = typeof params === 'string' ? params : JSON.stringify(params);
  return `${CACHE_PREFIX}${type}_${key}`;
};

const getCachedData = (key) => {
  try {
    const cached = localStorage.getItem(key);
    if (!cached) return null;
    
    const { data, timestamp } = JSON.parse(cached);
    const now = Date.now();
    
    if (now - timestamp > CACHE_DURATION) {
      localStorage.removeItem(key);
      return null;
    }
    
    return data;
  } catch (error) {
    console.error("Error reading cache:", error);
    return null;
  }
};

const setCachedData = (key, data) => {
  try {
    const cacheData = {
      data,
      timestamp: Date.now(),
    };
    localStorage.setItem(key, JSON.stringify(cacheData));
  } catch (error) {
    console.error("Error setting cache:", error);
    // If storage is full, clear old cache entries
    if (error.name === 'QuotaExceededError') {
      clearOldCache();
    }
  }
};

const clearOldCache = () => {
  try {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith(CACHE_PREFIX)) {
        const cached = localStorage.getItem(key);
        if (cached) {
          const { timestamp } = JSON.parse(cached);
          if (Date.now() - timestamp > CACHE_DURATION) {
            localStorage.removeItem(key);
          }
        }
      }
    });
  } catch (error) {
    console.error("Error clearing old cache:", error);
  }
};

// Create an axios instance with optimized settings
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000, // Reduced timeout for faster responses
});

// Request interceptor to add rate limiting
api.interceptors.request.use(
  async (config) => {
    // Skip rate limiting for certain requests
    if (config.skipRateLimit) {
      return config;
    }

    // Check rate limit before making request
    if (!canMakeRequest()) {
      const waitTime = REQUEST_WINDOW - (Date.now() - (requestHistory[0] || 0));
      if (waitTime > 0 && waitTime < REQUEST_WINDOW) {
        await new Promise(resolve => setTimeout(resolve, waitTime));
      }
    }

    // Check concurrent requests limit
    while (activeRequests >= MAX_CONCURRENT_REQUESTS) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    // Track this request
    activeRequests++;
    addRequestToHistory();

    return config;
  },
  (error) => {
    activeRequests = Math.max(0, activeRequests - 1);
    return Promise.reject(error);
  }
);

// Response interceptor to clean up tracking
api.interceptors.response.use(
  (response) => {
    activeRequests = Math.max(0, activeRequests - 1);
    return response;
  },
  (error) => {
    activeRequests = Math.max(0, activeRequests - 1);
    return Promise.reject(error);
  }
);

// Transform TheMealDB recipe to our format
const transformRecipe = (recipe) => {
  if (!recipe) return null;

  // Extract ingredients with measurements
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    
    if (ingredient && ingredient.trim()) {
      const measureStr = measure ? measure.trim() : "";
      if (measureStr) {
        ingredients.push(`${measureStr} ${ingredient.trim()}`);
      } else {
        ingredients.push(ingredient.trim());
      }
    }
  }

  // Parse instructions into steps
  let steps = [];
  if (recipe.strInstructions) {
    // Split instructions by newlines or periods
    steps = recipe.strInstructions
      .split(/\r\n|\n|\r|\.\s+/)
      .filter(step => step.trim().length > 0)
      .map(step => step.trim() + (step.trim().endsWith('.') ? '' : '.'));
  }

  // If no steps found, use the full instructions as one step
  if (steps.length === 0 && recipe.strInstructions) {
    steps = [recipe.strInstructions];
  }

  return {
    id: recipe.idMeal || recipe.id,
    name: recipe.strMeal || "Untitled Recipe",
    image: recipe.strMealThumb || recipe.image || "https://via.placeholder.com/400x300?text=No+Image",
    description: recipe.strMeal || "Delicious recipe from TheMealDB",
    ingredients: ingredients.length > 0 ? ingredients : [],
    steps: steps.length > 0 ? steps : ["Follow the recipe instructions."],
    category: recipe.strCategory || "",
    area: recipe.strArea || "",
    source: recipe.strSource || "",
    youtube: recipe.strYoutube || "",
    readyInMinutes: 0, // TheMealDB doesn't provide this
    servings: 0, // TheMealDB doesn't provide this
    healthScore: 0, // TheMealDB doesn't provide this
  };
};

// Transform TheMealDB search result (minimal data) to our format
const transformSearchResult = (recipe) => {
  return {
    id: recipe.idMeal || recipe.id,
    name: recipe.strMeal || "Untitled Recipe",
    image: recipe.strMealThumb || recipe.image || "https://via.placeholder.com/400x300?text=No+Image",
    description: recipe.strMeal || "Delicious recipe from TheMealDB",
    ingredients: [], // Will be populated when fetching full details
    steps: [],
  };
};

// Retry helper with exponential backoff
const retryRequest = async (fn, retries = 1, delay = 2000) => {
  try {
    return await fn();
  } catch (error) {
    // Don't retry on client errors (4xx)
    if (error.response?.status >= 400 && error.response?.status < 500) {
      throw error;
    }
    
    if (retries > 0) {
      // Check if we can make another request
      if (!canMakeRequest()) {
        const waitTime = REQUEST_WINDOW - (Date.now() - (requestHistory[0] || 0));
        await new Promise(resolve => setTimeout(resolve, Math.max(waitTime, delay)));
      } else {
        await new Promise(resolve => setTimeout(resolve, delay));
      }
      return retryRequest(fn, retries - 1, delay * 2);
    }
    throw error;
  }
};

// Get recipes by ingredients
export const getRecipes = async (filters = {}) => {
  try {
    const { ingredients = [] } = filters;
    const cacheKey = getCacheKey("recipes", { ingredients: ingredients.sort().join(",") });
    
    // Check cache first
    const cached = getCachedData(cacheKey);
    if (cached) {
      console.log("✅ Using cached recipes");
      return { data: cached };
    }

    // Check for duplicate pending call
    if (pendingFunctionCalls.has(cacheKey)) {
      console.log("⏳ Waiting for duplicate request to complete");
      return await pendingFunctionCalls.get(cacheKey);
    }

    // Require ingredients - don't fetch random recipes
    if (!ingredients.length) {
      console.warn("⚠️ No ingredients provided. Recipes will only be fetched when ingredients are specified.");
      return { data: [] };
    }

    // Check rate limit before making request
    if (!canMakeRequest()) {
      console.warn("⚠️ Rate limit reached, checking cache");
      const anyCache = getCachedData(cacheKey);
      if (anyCache) {
        console.log("✅ Using cached data due to rate limit");
        return { data: anyCache };
      }
      throw new Error("Rate limit reached. Please wait a moment and try again.");
    }

    // TheMealDB: Search by first ingredient (it only supports single ingredient filter)
    // We'll use the first ingredient and then filter results
    const firstIngredient = ingredients[0].trim().toLowerCase().replace(/\s+/g, '_');

    // Create promise for this request to prevent duplicates
    const requestPromise = (async () => {
      try {
        // Filter by ingredient - returns limited data
        const filterResponse = await retryRequest(() => api.get("/filter.php", {
          params: {
            i: firstIngredient,
          },
          skipRateLimit: false,
        }));

        if (!filterResponse.data.meals || filterResponse.data.meals.length === 0) {
          return { data: [] };
        }

        // Fetch full details for each recipe (limit to 10 to avoid too many requests)
        const mealIds = filterResponse.data.meals.slice(0, 10).map(meal => meal.idMeal);
        
        // Fetch full details for all recipes in parallel
        const detailPromises = mealIds.map(id => 
          retryRequest(() => api.get("/lookup.php", {
            params: { i: id },
            skipRateLimit: false,
          }))
        );

        const detailResponses = await Promise.all(detailPromises);
        const recipes = detailResponses
          .map(response => response.data.meals?.[0])
          .filter(Boolean);

        // Filter recipes that contain all specified ingredients (case-insensitive)
        const ingredientLower = ingredients.map(ing => ing.trim().toLowerCase());
        const filteredRecipes = recipes.filter(recipe => {
          const recipeIngredients = [];
          for (let i = 1; i <= 20; i++) {
            const ing = recipe[`strIngredient${i}`];
            if (ing && ing.trim()) {
              recipeIngredients.push(ing.trim().toLowerCase());
            }
          }
          // Check if recipe contains at least some of the requested ingredients
          return ingredientLower.some(reqIng => 
            recipeIngredients.some(recIng => recIng.includes(reqIng) || reqIng.includes(recIng))
          );
        });

        const transformed = filteredRecipes.map(transformRecipe).filter(Boolean);

        // Remove duplicates
        const uniqueRecipes = transformed.filter((recipe, index, self) =>
          index === self.findIndex(r => r.id === recipe.id)
        );

        // Cache the result
        setCachedData(cacheKey, uniqueRecipes);

        return { data: uniqueRecipes };
      } finally {
        // Remove from pending calls
        pendingFunctionCalls.delete(cacheKey);
      }
    })();

    // Store promise to prevent duplicates
    pendingFunctionCalls.set(cacheKey, requestPromise);
    
    return await requestPromise;
  } catch (error) {
    console.error("Error fetching recipes:", error);
    
    // Check cache as fallback
    const cacheKey = getCacheKey("recipes", { ingredients: filters.ingredients?.sort().join(",") || "" });
    const cached = getCachedData(cacheKey);
    if (cached) {
      console.log("⚠️ API error, using cached data");
      return { data: cached };
    }
    
    // Provide helpful error messages
    if (error.response) {
      if (error.response.status >= 500) {
        throw new Error("Server error. Please try again later.");
      }
    } else if (error.request) {
      throw new Error("Network error. Please check your internet connection.");
    } else if (error.message) {
      throw new Error(error.message);
    }
    
    throw new Error("Failed to fetch recipes. Please try again.");
  }
};

// Get recipe by ID
export const getRecipeById = async (id) => {
  try {
    const cacheKey = getCacheKey("recipe", id);
    
    // Check cache first
    const cached = getCachedData(cacheKey);
    if (cached) {
      console.log("✅ Using cached recipe");
      return { data: cached };
    }

    // Check rate limit
    if (!canMakeRequest()) {
      console.warn("⚠️ Rate limit reached for recipe details");
      throw new Error("Rate limit reached. Please wait a moment and try again.");
    }

    const response = await retryRequest(() => api.get("/lookup.php", {
      params: {
        i: id,
      },
      skipRateLimit: false,
    }));
    
    if (!response.data.meals || response.data.meals.length === 0) {
      const error = new Error("Recipe not found");
      error.response = { status: 404 };
      throw error;
    }

    const transformed = transformRecipe(response.data.meals[0]);
    
    if (!transformed) {
      const error = new Error("Recipe not found");
      error.response = { status: 404 };
      throw error;
    }

    // Cache the result
    setCachedData(cacheKey, transformed);
    
    return { data: transformed };
  } catch (error) {
    console.error("Error fetching recipe:", error);
    
    // Check cache as fallback
    const cacheKey = getCacheKey("recipe", id);
    const cached = getCachedData(cacheKey);
    if (cached) {
      console.log("⚠️ API error, using cached data");
      return { data: cached };
    }
    
    if (error.response) {
      if (error.response.status === 404) {
        throw new Error("Recipe not found. Please check the recipe ID.");
      } else if (error.response.status >= 500) {
        throw new Error("Server error. Please try again later.");
      }
    } else if (error.request) {
      throw new Error("Network error. Please check your internet connection.");
    } else if (error.message) {
      throw new Error(error.message);
    }
    throw new Error("Failed to fetch recipe. Please try again.");
  }
};

// Search recipes by name
export const searchRecipes = async (query) => {
  try {
    const cacheKey = getCacheKey("search", query.toLowerCase());
    
    // Check cache first
    const cached = getCachedData(cacheKey);
    if (cached) {
      console.log("✅ Using cached search results");
      return { data: cached };
    }

    // Check rate limit
    if (!canMakeRequest()) {
      console.warn("⚠️ Rate limit reached for search");
      throw new Error("Rate limit reached. Please wait a moment and try again.");
    }

    const response = await retryRequest(() => api.get("/search.php", {
      params: {
        s: query,
      },
      skipRateLimit: false,
    }));
    
    if (!response.data.meals || response.data.meals.length === 0) {
      return { data: [] };
    }

    // Limit to 10 results
    const meals = response.data.meals.slice(0, 10);
    const transformed = meals.map(transformRecipe).filter(Boolean);
    
    // Cache the result
    setCachedData(cacheKey, transformed);
    
    return { data: transformed };
  } catch (error) {
    console.error("Error searching recipes:", error);
    
    // Check cache as fallback
    const cacheKey = getCacheKey("search", query.toLowerCase());
    const cached = getCachedData(cacheKey);
    if (cached) {
      console.log("⚠️ API error, using cached data");
      return { data: cached };
    }
    
    return { data: [] };
  }
};

export default api;