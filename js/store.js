// ============================================
// AllRecipe — State Management Store
// ============================================

class Store {
    constructor() {
        this.state = {
            theme: this.loadTheme(),
            favorites: this.loadFavorites(),
            checkedIngredients: {},
            activeFilters: {
                country: [],
                cuisine: [],
                mealType: [],
                difficulty: [],
                dietary: [],
                time: []
            },
            searchQuery: '',
            viewMode: 'grid' // 'grid' or 'list'
        };
        this.listeners = {};
    }

    // ── Theme ──

    loadTheme() {
        const saved = localStorage.getItem('allrecipe-theme');
        if (saved) return saved;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    getTheme() {
        return this.state.theme;
    }

    toggleTheme() {
        this.state.theme = this.state.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('allrecipe-theme', this.state.theme);
        document.documentElement.setAttribute('data-theme', this.state.theme);
        this.emit('themeChanged', this.state.theme);
    }

    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.state.theme);
    }

    // ── Favorites ──

    loadFavorites() {
        try {
            const saved = localStorage.getItem('allrecipe-favorites');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    }

    saveFavorites() {
        localStorage.setItem('allrecipe-favorites', JSON.stringify(this.state.favorites));
    }

    getFavorites() {
        return [...this.state.favorites];
    }

    getFavoriteCount() {
        return this.state.favorites.length;
    }

    isFavorite(recipeSlug) {
        return this.state.favorites.includes(recipeSlug);
    }

    toggleFavorite(recipeSlug) {
        const index = this.state.favorites.indexOf(recipeSlug);
        if (index > -1) {
            this.state.favorites.splice(index, 1);
        } else {
            this.state.favorites.push(recipeSlug);
        }
        this.saveFavorites();
        this.emit('favoritesChanged', this.state.favorites);
        return this.isFavorite(recipeSlug);
    }

    // ── Checked Ingredients ──

    toggleIngredient(recipeSlug, ingredientIndex) {
        if (!this.state.checkedIngredients[recipeSlug]) {
            this.state.checkedIngredients[recipeSlug] = [];
        }
        const arr = this.state.checkedIngredients[recipeSlug];
        const idx = arr.indexOf(ingredientIndex);
        if (idx > -1) {
            arr.splice(idx, 1);
        } else {
            arr.push(ingredientIndex);
        }
    }

    isIngredientChecked(recipeSlug, ingredientIndex) {
        return this.state.checkedIngredients[recipeSlug]?.includes(ingredientIndex) || false;
    }

    // ── Filters ──

    getFilters() {
        return { ...this.state.activeFilters };
    }

    setFilter(category, values) {
        this.state.activeFilters[category] = values;
        this.emit('filtersChanged', this.state.activeFilters);
    }

    toggleFilter(category, value) {
        const arr = this.state.activeFilters[category] || [];
        const idx = arr.indexOf(value);
        if (idx > -1) {
            arr.splice(idx, 1);
        } else {
            arr.push(value);
        }
        this.state.activeFilters[category] = arr;
        this.emit('filtersChanged', this.state.activeFilters);
    }

    clearFilters() {
        this.state.activeFilters = {
            country: [],
            cuisine: [],
            mealType: [],
            difficulty: [],
            dietary: [],
            time: []
        };
        this.emit('filtersChanged', this.state.activeFilters);
    }

    hasActiveFilters() {
        return Object.values(this.state.activeFilters).some(arr => arr.length > 0);
    }

    // ── Search ──

    setSearchQuery(query) {
        this.state.searchQuery = query;
        this.emit('searchChanged', query);
    }

    getSearchQuery() {
        return this.state.searchQuery;
    }

    // ── View Mode ──

    setViewMode(mode) {
        this.state.viewMode = mode;
        this.emit('viewModeChanged', mode);
    }

    getViewMode() {
        return this.state.viewMode;
    }

    // ── Event System ──

    on(event, callback) {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event].push(callback);
        return () => this.off(event, callback);
    }

    off(event, callback) {
        if (!this.listeners[event]) return;
        this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
    }

    emit(event, data) {
        if (!this.listeners[event]) return;
        this.listeners[event].forEach(cb => cb(data));
    }
}

export const store = new Store();
