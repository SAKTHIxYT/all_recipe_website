// ============================================
// AllRecipe — Navbar Component
// ============================================

import { store } from '../store.js';
import { router } from '../router.js';

export function renderNavbar() {
    const favCount = store.getFavoriteCount();
    const theme = store.getTheme();

    return `
    <nav class="navbar" id="navbar">
        <div class="navbar__inner">
            <a class="navbar__logo" data-link href="#/">
                <span class="navbar__logo-icon">🍽️</span>
                Recipe<span>Explorer</span>
            </a>

            <div class="navbar__nav" id="desktop-nav">
                <a class="navbar__link" data-route="countries" href="#/countries">Countries</a>
                <a class="navbar__link" data-route="recipes" href="#/recipes">Recipes</a>
                <a class="navbar__link" data-route="ingredients" href="#/ingredients">Ingredients</a>
                <a class="navbar__link" data-route="about" href="#/about">About</a>
                <a class="navbar__link" data-route="contact" href="#/contact">Contact</a>
            </div>

            <div class="navbar__actions">
                <button class="navbar__action-btn" id="search-btn" aria-label="Search recipes" title="Search">
                    <i data-lucide="search" style="width:20px;height:20px"></i>
                </button>
                <button class="navbar__action-btn theme-toggle" id="theme-toggle" aria-label="Toggle theme" title="Toggle dark mode">
                    <i data-lucide="${theme === 'dark' ? 'sun' : 'moon'}" style="width:20px;height:20px" class="theme-toggle__icon"></i>
                </button>
                <a class="navbar__action-btn" href="#/favorites" aria-label="Favorites" title="Favorites">
                    <i data-lucide="heart" style="width:20px;height:20px"></i>
                    ${favCount > 0 ? `<span class="navbar__fav-count">${favCount}</span>` : ''}
                </a>
                <button class="navbar__hamburger" id="hamburger-btn" aria-label="Menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </div>
    </nav>
    `;
}

export function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 50) {
            navbar.classList.add('navbar--scrolled');
        } else {
            navbar.classList.remove('navbar--scrolled');
        }
        lastScroll = currentScroll;
    });

    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            store.toggleTheme();
            updateThemeIcon();
        });
    }

    // Search button
    const searchBtn = document.getElementById('search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            openSearchOverlay();
        });
    }

    // Hamburger
    const hamburger = document.getElementById('hamburger-btn');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            const nav = document.getElementById('desktop-nav');
            nav.classList.toggle('navbar__nav--mobile-open');
        });
    }

    // Update favorite count on change
    store.on('favoritesChanged', () => {
        const header = document.getElementById('main-header');
        if (header) {
            header.innerHTML = renderNavbar();
            if (window.lucide) window.lucide.createIcons();
            initNavbar();
        }
    });
}

function updateThemeIcon() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;
    const theme = store.getTheme();
    const icon = themeToggle.querySelector('i');
    if (icon) {
        icon.setAttribute('data-lucide', theme === 'dark' ? 'sun' : 'moon');
        if (window.lucide) window.lucide.createIcons();
    }
}

function openSearchOverlay() {
    const overlay = document.getElementById('search-overlay');
    if (overlay) {
        // Dispatch a custom event that the search component listens for
        window.dispatchEvent(new CustomEvent('openSearch'));
    }
}
