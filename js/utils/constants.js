// ============================================
// AllRecipe — App Constants
// ============================================

export const APP_NAME = 'Recipe Explorer';
export const APP_TAGLINE = 'Discover World Cuisines';

export const ITEMS_PER_PAGE = 12;
export const SEARCH_DEBOUNCE_MS = 300;
export const TOAST_DURATION_MS = 3000;

export const MEAL_TYPES = [
    { name: 'Breakfast', icon: '🌅', emoji: '🥞' },
    { name: 'Lunch', icon: '☀️', emoji: '🥗' },
    { name: 'Dinner', icon: '🌙', emoji: '🍝' },
    { name: 'Desserts', icon: '🍰', emoji: '🎂' },
    { name: 'Snacks', icon: '🍿', emoji: '🥨' },
    { name: 'Beverages', icon: '🥤', emoji: '🍹' }
];

export const DIETARY_OPTIONS = [
    'Vegetarian',
    'Vegan',
    'Gluten-Free',
    'Keto',
    'Paleo',
    'Dairy-Free',
    'Nut-Free',
    'Low-Carb'
];

export const DIFFICULTY_LEVELS = ['Easy', 'Medium', 'Advanced'];

export const TIME_RANGES = [
    'Under 15 min',
    '15-30 min',
    '30-60 min',
    '60+ min'
];

export const CUISINE_TYPES = [
    'Italian',
    'Japanese',
    'Mexican',
    'Indian',
    'French',
    'Thai',
    'Moroccan',
    'Peruvian',
    'Chinese',
    'Greek',
    'Korean',
    'Turkish'
];

export const INGREDIENT_CATEGORIES = [
    { name: 'Proteins', emoji: '🥩' },
    { name: 'Vegetables', emoji: '🥬' },
    { name: 'Fruits', emoji: '🍎' },
    { name: 'Grains & Pasta', emoji: '🌾' },
    { name: 'Dairy', emoji: '🧀' },
    { name: 'Spices & Herbs', emoji: '🌿' },
    { name: 'Oils & Sauces', emoji: '🫒' },
    { name: 'Seafood', emoji: '🐟' }
];

export const SORT_OPTIONS = [
    { value: 'default', label: 'Featured' },
    { value: 'name-asc', label: 'Name (A-Z)' },
    { value: 'name-desc', label: 'Name (Z-A)' },
    { value: 'time-asc', label: 'Quickest First' },
    { value: 'time-desc', label: 'Longest First' },
    { value: 'difficulty', label: 'Difficulty' }
];
