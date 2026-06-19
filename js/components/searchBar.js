// ============================================
// AllRecipe — Search Overlay Component
// ============================================

import { recipes } from '../data/recipes.js';
import { countries } from '../data/countries.js';
import { ingredients } from '../data/ingredients.js';
import { debounce } from '../utils/helpers.js';

export function renderSearchOverlay() {
    return `
    <div class="search-overlay" id="search-modal">
        <div class="search-overlay__container">
            <div class="search-overlay__input-wrapper">
                <i data-lucide="search" style="width:24px;height:24px"></i>
                <input 
                    class="search-overlay__input" 
                    id="search-input" 
                    type="text" 
                    placeholder="Search recipes, countries, ingredients..." 
                    autocomplete="off"
                    autofocus
                >
                <button class="search-overlay__close" id="search-close">ESC</button>
            </div>
            <div class="search-overlay__results" id="search-results">
                <div class="search-overlay__empty">
                    <p>Start typing to search across recipes, countries, and ingredients...</p>
                </div>
            </div>
        </div>
    </div>
    `;
}

export function initSearchOverlay() {
    const overlay = document.getElementById('search-modal');
    const input = document.getElementById('search-input');
    const closeBtn = document.getElementById('search-close');
    const resultsContainer = document.getElementById('search-results');

    if (!overlay) return;

    // Open search
    window.addEventListener('openSearch', () => {
        overlay.classList.add('search-overlay--active');
        setTimeout(() => input?.focus(), 100);
    });

    // Close search
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            overlay.classList.remove('search-overlay--active');
            if (input) input.value = '';
            if (resultsContainer) resultsContainer.innerHTML = '<div class="search-overlay__empty"><p>Start typing to search...</p></div>';
        });
    }

    // Close on overlay click
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('search-overlay--active');
        }
    });

    // Close on ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('search-overlay--active')) {
            overlay.classList.remove('search-overlay--active');
        }
        // Open on Ctrl/Cmd + K
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            overlay.classList.add('search-overlay--active');
            setTimeout(() => input?.focus(), 100);
        }
    });

    // Search input
    if (input) {
        const performSearch = debounce((query) => {
            if (!query || query.length < 2) {
                resultsContainer.innerHTML = '<div class="search-overlay__empty"><p>Start typing to search...</p></div>';
                return;
            }
            const results = search(query);
            renderResults(results, resultsContainer, overlay);
        }, 200);

        input.addEventListener('input', (e) => {
            performSearch(e.target.value);
        });

        // Enter to go to search page
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const q = input.value.trim();
                if (q) {
                    overlay.classList.remove('search-overlay--active');
                    window.location.hash = `#/search?q=${encodeURIComponent(q)}`;
                }
            }
        });
    }
}

function search(query) {
    const q = query.toLowerCase().trim();
    
    const matchedRecipes = recipes.filter(r =>
        r.title.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.tags?.some(t => t.includes(q))
    ).slice(0, 5);

    const matchedCountries = countries.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.cuisine.toLowerCase().includes(q)
    ).slice(0, 3);

    const matchedIngredients = ingredients.filter(i =>
        i.name.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
    ).slice(0, 4);

    return { recipes: matchedRecipes, countries: matchedCountries, ingredients: matchedIngredients };
}

function renderResults(results, container, overlay) {
    const { recipes: recs, countries: ctrs, ingredients: ings } = results;
    
    if (!recs.length && !ctrs.length && !ings.length) {
        container.innerHTML = '<div class="search-overlay__empty"><p>No results found. Try a different search term.</p></div>';
        return;
    }

    let html = '';

    if (recs.length) {
        html += '<div class="search-overlay__category">Recipes</div>';
        recs.forEach(r => {
            html += `
            <div class="search-overlay__item" data-link="#/recipes/${r.slug}">
                <div class="search-overlay__item-img">
                    <img src="https://images.unsplash.com/${r.image}?w=96&h=96&fit=crop&q=80" alt="${r.title}" loading="lazy">
                </div>
                <div class="search-overlay__item-info">
                    <div class="search-overlay__item-title">${r.title}</div>
                    <div class="search-overlay__item-meta">${r.country} · ${r.mealType} · ${r.difficulty}</div>
                </div>
            </div>
            `;
        });
    }

    if (ctrs.length) {
        html += '<div class="search-overlay__category">Countries</div>';
        ctrs.forEach(c => {
            html += `
            <div class="search-overlay__item" data-link="#/countries/${c.slug}">
                <div class="search-overlay__item-img" style="display:flex;align-items:center;justify-content:center;font-size:1.5rem;background:var(--color-surface-elevated);border-radius:var(--radius-md);">
                    ${c.flag}
                </div>
                <div class="search-overlay__item-info">
                    <div class="search-overlay__item-title">${c.name}</div>
                    <div class="search-overlay__item-meta">${c.cuisine} Cuisine</div>
                </div>
            </div>
            `;
        });
    }

    if (ings.length) {
        html += '<div class="search-overlay__category">Ingredients</div>';
        ings.forEach(i => {
            html += `
            <div class="search-overlay__item" data-link="#/ingredients/${i.slug}">
                <div class="search-overlay__item-img">
                    <img src="https://images.unsplash.com/${i.image}?w=96&h=96&fit=crop&q=80" alt="${i.name}" loading="lazy">
                </div>
                <div class="search-overlay__item-info">
                    <div class="search-overlay__item-title">${i.name}</div>
                    <div class="search-overlay__item-meta">${i.category}</div>
                </div>
            </div>
            `;
        });
    }

    container.innerHTML = html;

    // Add click handlers
    container.querySelectorAll('.search-overlay__item').forEach(item => {
        item.addEventListener('click', () => {
            const link = item.dataset.link;
            if (link) {
                overlay.classList.remove('search-overlay--active');
                window.location.hash = link;
            }
        });
    });
}
