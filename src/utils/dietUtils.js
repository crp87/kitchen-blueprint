const nonVegKeywords = ['chicken','beef','pork','lamb','fish','shrimp','crab','bacon','ham','anchovy','salami','sausage','turkey'];
const veganForbidden = ['egg','milk','cheese','yogurt','butter','honey'];
const ketoHighCarbKeywords = ['sugar','rice','pasta','bread','potato','potatoes','flour','corn','banana','oats','cereal'];
const jainRootVegetables = ['onion','garlic','ginger','potato','sweet potato','carrot','beetroot','radish','turnip'];

export const matchesDiet = (recipe, diet) => {
  if (!recipe || !recipe.ingredients) return true;
  const ingredients = recipe.ingredients.join(' ').toLowerCase();

  switch ((diet || '').toLowerCase()) {
    case 'veg':
      // veg: no obvious non-veg keywords
      return !nonVegKeywords.some(k => ingredients.includes(k));
    case 'vegan':
      return !nonVegKeywords.some(k => ingredients.includes(k)) && !veganForbidden.some(k => ingredients.includes(k));
    case 'keto':
      // naive: ensure not many high-carb keywords
      return !ketoHighCarbKeywords.some(k => ingredients.includes(k));
    case 'high protein':
      // prefer recipes with eggs/cheese/legumes/meat/fish or high-protein keywords
      return /egg|chicken|beef|lamb|pork|fish|tofu|lentil|chickpea|cheese|yogurt|tuna|salmon/.test(ingredients);
    case 'jain':
      // jain avoids root vegetables; if any root veg detected, return false
      return !jainRootVegetables.some(k => ingredients.includes(k));
    default:
      return true;
  }
};

export const DIET_OPTIONS = ['Any','Veg','Vegan','Keto','High Protein','Jain'];

export default { matchesDiet, DIET_OPTIONS };
