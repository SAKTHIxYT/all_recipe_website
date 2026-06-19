// ============================================
// AllRecipe — Filter Sidebar, Hero, Skeleton, Modal Components
// ============================================

import { store } from '../store.js';
import { DIFFICULTY_LEVELS, TIME_RANGES, DIETARY_OPTIONS, CUISINE_TYPES } from '../utils/constants.js';
import { countries } from '../data/countries.js';

// ── Filter Sidebar ──
export function renderFilterSidebar(options = {}) {
    const { showCountry = true, showCuisine = true, showDifficulty = true, showTime = true, showDietary = true } = options;
    const filters = store.getFilters();

    let html = `<aside class="filter-sidebar">
        <div class="filter-sidebar__title">
            Filters
            <span class="filter-sidebar__clear" id="clear-filters">Clear All</span>
        </div>`;

    if (showCountry) {
        html += renderFilterGroup('Country', 'country', countries.map(c => c.name), filters.country);
    }
    if (showCuisine) {
        html += renderFilterGroup('Cuisine', 'cuisine', CUISINE_TYPES, filters.cuisine);
    }
    if (showDifficulty) {
        html += renderFilterGroup('Difficulty', 'difficulty', DIFFICULTY_LEVELS, filters.difficulty);
    }
    if (showTime) {
        html += renderFilterGroup('Cooking Time', 'time', TIME_RANGES, filters.time);
    }
    if (showDietary) {
        html += renderFilterGroup('Dietary', 'dietary', DIETARY_OPTIONS, filters.dietary);
    }

    html += '</aside>';
    return html;
}

function renderFilterGroup(title, category, options, activeValues = []) {
    return `
    <div class="filter-group">
        <div class="filter-group__header" data-toggle-group="${category}">
            <span class="filter-group__title">${title}</span>
            <i data-lucide="chevron-down" style="width:16px;height:16px" class="filter-group__toggle filter-group__toggle--open"></i>
        </div>
        <div class="filter-group__options" id="filter-options-${category}">
            ${options.map(opt => `
                <label class="filter-option ${activeValues.includes(opt) ? 'filter-option--active' : ''}" data-filter-category="${category}" data-filter-value="${opt}">
                    <span class="filter-option__checkbox">
                        ${activeValues.includes(opt) ? '<i data-lucide="check" style="width:12px;height:12px"></i>' : ''}
                    </span>
                    <span class="filter-option__label">${opt}</span>
                </label>
            `).join('')}
        </div>
    </div>
    `;
}

export function initFilterSidebar(onFilterChange) {
    // Filter option clicks
    document.querySelectorAll('.filter-option').forEach(option => {
        option.addEventListener('click', (e) => {
            e.preventDefault();
            const category = option.dataset.filterCategory;
            const value = option.dataset.filterValue;
            store.toggleFilter(category, value);
            
            // visually update the option
            option.classList.toggle('filter-option--active');
            const checkbox = option.querySelector('.filter-option__checkbox');
            if (option.classList.contains('filter-option--active')) {
                checkbox.innerHTML = '<i data-lucide="check" style="width:12px;height:12px"></i>';
            } else {
                checkbox.innerHTML = '';
            }
            if (window.lucide) window.lucide.createIcons();

            if (onFilterChange) onFilterChange();
        });
    });

    // Clear all filters
    const clearBtn = document.getElementById('clear-filters');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            store.clearFilters();
            if (onFilterChange) onFilterChange();
        });
    }

    // Toggle filter groups
    document.querySelectorAll('[data-toggle-group]').forEach(header => {
        header.addEventListener('click', () => {
            const category = header.dataset.toggleGroup;
            const options = document.getElementById(`filter-options-${category}`);
            const icon = header.querySelector('.filter-group__toggle');
            if (options) {
                options.style.display = options.style.display === 'none' ? 'flex' : 'none';
                icon?.classList.toggle('filter-group__toggle--open');
            }
        });
    });
}

// ── Hero Section ──
export function renderHero(options = {}) {
    const { 
        title = '', subtitle = '', image = '', 
        size = '', actions = '', overlay = true,
        breadcrumb = ''
    } = options;

    return `
    <section class="hero ${size ? `hero--${size}` : ''}">
        <div class="hero__bg">
            <img src="https://images.unsplash.com/${image}?w=1600&h=900&fit=crop&q=80&auto=format" 
                 alt="${title}" loading="eager">
        </div>
        ${overlay ? '<div class="hero__overlay"></div>' : ''}
        <div class="hero__content animate-fade-in-up">
            ${breadcrumb}
            <h1 class="hero__title">${title}</h1>
            ${subtitle ? `<p class="hero__subtitle">${subtitle}</p>` : ''}
            ${actions ? `<div class="hero__actions">${actions}</div>` : ''}
        </div>
    </section>
    `;
}

// ── Skeleton Loader ──
export function renderSkeletonCards(count = 6) {
    return Array.from({ length: count }, () => `
        <div class="recipe-card">
            <div class="skeleton skeleton--image"></div>
            <div style="padding: var(--space-md) var(--space-lg) var(--space-lg);">
                <div class="skeleton skeleton--text-sm" style="width:40%;margin-bottom:var(--space-sm)"></div>
                <div class="skeleton skeleton--title"></div>
                <div class="skeleton skeleton--text"></div>
                <div class="skeleton skeleton--text" style="width:80%"></div>
            </div>
        </div>
    `).join('');
}

// ── Mobile Nav ──
export function renderMobileNav() {
    return `
    <div class="mobile-nav">
        <div class="mobile-nav__inner">
            <a class="mobile-nav__item" data-route="" href="#/">
                <i data-lucide="home" style="width:20px;height:20px"></i>
                <span>Home</span>
            </a>
            <a class="mobile-nav__item" data-route="countries" href="#/countries">
                <i data-lucide="globe" style="width:20px;height:20px"></i>
                <span>Countries</span>
            </a>
            <a class="mobile-nav__item" data-route="recipes" href="#/recipes">
                <i data-lucide="chef-hat" style="width:20px;height:20px"></i>
                <span>Recipes</span>
            </a>
            <a class="mobile-nav__item" data-route="search" href="#/search">
                <i data-lucide="search" style="width:20px;height:20px"></i>
                <span>Search</span>
            </a>
            <a class="mobile-nav__item" data-route="favorites" href="#/favorites">
                <i data-lucide="heart" style="width:20px;height:20px"></i>
                <span>Favorites</span>
            </a>
        </div>
    </div>
    `;
}
