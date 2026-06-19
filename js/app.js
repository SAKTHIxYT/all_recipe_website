// ============================================
// AllRecipe — Main Application Entry Point
// ============================================

import { Router } from './router.js';
import { store } from './store.js';

// Components
import { renderNavbar, initNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { renderSearchOverlay, initSearchOverlay } from './components/searchBar.js';
import { initToast } from './components/toast.js';
import { renderMobileNav } from './components/hero.js';

// Pages
import { renderHomePage, initHomePage } from './pages/home.js';
import { renderCountriesPage, initCountriesPage, renderCountryDetailPage, initCountryDetailPage } from './pages/countries.js';
import { renderRecipesPage, initRecipesPage } from './pages/recipes.js';
import { renderRecipeDetailPage, initRecipeDetailPage } from './pages/recipeDetail.js';
import { renderIngredientsPage, initIngredientsPage, renderIngredientDetailPage, initIngredientDetailPage } from './pages/ingredients.js';
import { renderFavoritesPage, initFavoritesPage, renderSearchPage, initSearchPage, renderAboutPage, renderContactPage, initContactPage } from './pages/favorites.js';

// ── Initialize App ──
class App {
    constructor() {
        this.router = new Router();
        this.init();
    }

    init() {
        // Apply saved theme
        store.applyTheme();

        // Render persistent UI
        this.renderShell();

        // Setup routes
        this.setupRoutes();

        // Init global components
        initNavbar();
        initSearchOverlay();
        initToast();

        // Start router
        this.router.start();

        console.log('🍽️ AllRecipe initialized successfully!');
    }

    renderShell() {
        // Header
        const header = document.getElementById('main-header');
        if (header) {
            header.innerHTML = renderNavbar();
        }

        // Footer
        const footer = document.getElementById('main-footer');
        if (footer) {
            footer.innerHTML = renderFooter();
        }

        // Mobile Nav
        const mobileNav = document.getElementById('mobile-nav');
        if (mobileNav) {
            mobileNav.innerHTML = renderMobileNav();
        }

        // Search Overlay
        const searchOverlay = document.getElementById('search-overlay');
        if (searchOverlay) {
            searchOverlay.innerHTML = renderSearchOverlay();
        }

        // Init Lucide icons
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    setupRoutes() {
        this.router
            // Home
            .on('', async () => {
                const html = renderHomePage();
                await this.afterRender();
                setTimeout(() => initHomePage(), 50);
                return html;
            })
            // Countries
            .on('countries', async () => {
                const html = renderCountriesPage();
                await this.afterRender();
                setTimeout(() => initCountriesPage(), 50);
                return html;
            })
            // Country Detail
            .on('countries/:slug', async (params) => {
                const html = renderCountryDetailPage(params);
                await this.afterRender();
                setTimeout(() => initCountryDetailPage(), 50);
                return html;
            })
            // Recipes
            .on('recipes', async (params, query) => {
                const html = renderRecipesPage(params, query);
                await this.afterRender();
                setTimeout(() => initRecipesPage(), 50);
                return html;
            })
            // Recipe Detail
            .on('recipes/:slug', async (params) => {
                const html = renderRecipeDetailPage(params);
                await this.afterRender();
                setTimeout(() => initRecipeDetailPage(), 50);
                return html;
            })
            // Ingredients
            .on('ingredients', async () => {
                const html = renderIngredientsPage();
                await this.afterRender();
                setTimeout(() => initIngredientsPage(), 50);
                return html;
            })
            // Ingredient Detail
            .on('ingredients/:slug', async (params) => {
                const html = renderIngredientDetailPage(params);
                await this.afterRender();
                setTimeout(() => initIngredientDetailPage(), 50);
                return html;
            })
            // Favorites
            .on('favorites', async () => {
                const html = renderFavoritesPage();
                await this.afterRender();
                setTimeout(() => initFavoritesPage(), 50);
                return html;
            })
            // Search
            .on('search', async (params, query) => {
                const html = renderSearchPage(params, query);
                await this.afterRender();
                setTimeout(() => initSearchPage(), 50);
                return html;
            })
            // About
            .on('about', async () => {
                const html = renderAboutPage();
                await this.afterRender();
                return html;
            })
            // Contact
            .on('contact', async () => {
                const html = renderContactPage();
                await this.afterRender();
                setTimeout(() => initContactPage(), 50);
                return html;
            });
    }

    async afterRender() {
        // Small delay for DOM to update
        return new Promise(r => setTimeout(r, 10));
    }
}

// ── Start the app ──
document.addEventListener('DOMContentLoaded', () => {
    new App();
});

// Also handle if DOM is already loaded (module scripts)
if (document.readyState !== 'loading') {
    new App();
}
