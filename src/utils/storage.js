const COLLECTIONS_KEY = 'kb_collections_v1';
const PLANNER_KEY = 'kb_meal_planner_v1';

export const getCollections = () => {
  try {
    const raw = localStorage.getItem(COLLECTIONS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.error('Error reading collections', e);
    return {};
  }
};

export const saveCollections = (collections) => {
  try {
    localStorage.setItem(COLLECTIONS_KEY, JSON.stringify(collections));
  } catch (e) {
    console.error('Error saving collections', e);
  }
};

export const toggleBookmark = (recipe, collectionName = 'Favorites') => {
  const collections = getCollections();
  const col = collections[collectionName] || [];
  const exists = col.some(r => r.id === recipe.id);
  let next;
  if (exists) {
    next = col.filter(r => r.id !== recipe.id);
  } else {
    next = [recipe, ...col];
  }
  collections[collectionName] = next;
  saveCollections(collections);
  return { collections, added: !exists };
};

export const isBookmarked = (recipeId, collectionName = 'Favorites') => {
  const collections = getCollections();
  const col = collections[collectionName] || [];
  return col.some(r => r.id === recipeId);
};

export const getPlanner = () => {
  try {
    const raw = localStorage.getItem(PLANNER_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.error('Error reading planner', e);
    return {};
  }
};

export const savePlanner = (planner) => {
  try {
    localStorage.setItem(PLANNER_KEY, JSON.stringify(planner));
  } catch (e) {
    console.error('Error saving planner', e);
  }
};

export default { getCollections, saveCollections, toggleBookmark, isBookmarked, getPlanner, savePlanner };
