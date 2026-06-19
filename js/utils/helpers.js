// ============================================
// AllRecipe — Utility Helpers
// ============================================

/**
 * Debounce a function call
 */
export function debounce(fn, delay = 300) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

/**
 * Throttle a function call
 */
export function throttle(fn, limit = 100) {
    let inThrottle;
    return (...args) => {
        if (!inThrottle) {
            fn(...args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

/**
 * Create a slug from text
 */
export function slugify(text) {
    return text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/**
 * Format time in minutes to human-readable
 */
export function formatTime(minutes) {
    if (minutes < 60) return `${minutes} min`;
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (mins === 0) return `${hrs} hr`;
    return `${hrs} hr ${mins} min`;
}

/**
 * Truncate text to a max length
 */
export function truncate(text, maxLength = 100) {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).trim() + '...';
}

/**
 * Capitalize first letter
 */
export function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Title case
 */
export function titleCase(str) {
    return str.split(' ').map(word => capitalize(word)).join(' ');
}

/**
 * Get difficulty badge class
 */
export function getDifficultyClass(difficulty) {
    const map = {
        'Easy': 'badge--difficulty-easy',
        'Medium': 'badge--difficulty-medium',
        'Advanced': 'badge--difficulty-advanced'
    };
    return map[difficulty] || 'badge--neutral';
}

/**
 * Generate Unsplash image URL with size params
 */
export function unsplashUrl(id, width = 800, height = 600) {
    return `https://images.unsplash.com/${id}?w=${width}&h=${height}&fit=crop&q=80&auto=format`;
}

/**
 * Get random items from array
 */
export function getRandomItems(arr, count) {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

/**
 * Filter recipes by multiple criteria
 */
export function filterRecipes(recipes, filters) {
    return recipes.filter(recipe => {
        // Country filter
        if (filters.country?.length && !filters.country.includes(recipe.country)) {
            return false;
        }
        // Cuisine filter
        if (filters.cuisine?.length && !filters.cuisine.includes(recipe.cuisine)) {
            return false;
        }
        // Meal type filter
        if (filters.mealType?.length && !filters.mealType.includes(recipe.mealType)) {
            return false;
        }
        // Difficulty filter
        if (filters.difficulty?.length && !filters.difficulty.includes(recipe.difficulty)) {
            return false;
        }
        // Dietary filter (AND logic)
        if (filters.dietary?.length && !filters.dietary.every(d => recipe.dietary?.includes(d))) {
            return false;
        }
        // Time filter
        if (filters.time?.length) {
            const totalTime = recipe.prepTime + recipe.cookTime;
            const timeMatch = filters.time.some(t => {
                if (t === 'Under 15 min') return totalTime <= 15;
                if (t === '15-30 min') return totalTime > 15 && totalTime <= 30;
                if (t === '30-60 min') return totalTime > 30 && totalTime <= 60;
                if (t === '60+ min') return totalTime > 60;
                return true;
            });
            if (!timeMatch) return false;
        }
        return true;
    });
}

/**
 * Search recipes by query
 */
export function searchRecipes(recipes, query) {
    if (!query) return recipes;
    const q = query.toLowerCase().trim();
    return recipes.filter(recipe =>
        recipe.title.toLowerCase().includes(q) ||
        recipe.country.toLowerCase().includes(q) ||
        recipe.cuisine.toLowerCase().includes(q) ||
        recipe.description.toLowerCase().includes(q) ||
        recipe.ingredients.some(ing => ing.item.toLowerCase().includes(q)) ||
        recipe.dietary?.some(d => d.toLowerCase().includes(q)) ||
        recipe.mealType.toLowerCase().includes(q)
    );
}

/**
 * Sort recipes
 */
export function sortRecipes(recipes, sortBy) {
    const sorted = [...recipes];
    switch (sortBy) {
        case 'name-asc':
            return sorted.sort((a, b) => a.title.localeCompare(b.title));
        case 'name-desc':
            return sorted.sort((a, b) => b.title.localeCompare(a.title));
        case 'time-asc':
            return sorted.sort((a, b) => (a.prepTime + a.cookTime) - (b.prepTime + b.cookTime));
        case 'time-desc':
            return sorted.sort((a, b) => (b.prepTime + b.cookTime) - (a.prepTime + a.cookTime));
        case 'difficulty':
            const diffOrder = { 'Easy': 1, 'Medium': 2, 'Advanced': 3 };
            return sorted.sort((a, b) => (diffOrder[a.difficulty] || 2) - (diffOrder[b.difficulty] || 2));
        default:
            return sorted;
    }
}

/**
 * Paginate an array
 */
export function paginate(items, page = 1, perPage = 12) {
    const start = (page - 1) * perPage;
    const end = start + perPage;
    return {
        items: items.slice(start, end),
        currentPage: page,
        totalPages: Math.ceil(items.length / perPage),
        totalItems: items.length,
        hasNext: end < items.length,
        hasPrev: page > 1
    };
}

/**
 * Delegate event handling
 */
export function delegate(parent, selector, event, handler) {
    parent.addEventListener(event, (e) => {
        const target = e.target.closest(selector);
        if (target && parent.contains(target)) {
            handler(e, target);
        }
    });
}
