// ============================================
// AllRecipe — Country Card Component
// ============================================

import { getRecipeCountByCountry } from '../data/recipes.js';

export function renderCountryCard(country) {
    const recipeCount = getRecipeCountByCountry(country.name);
    
    return `
    <article class="country-card hover-lift" data-country-slug="${country.slug}">
        <div class="country-card__image">
            <img 
                src="https://images.unsplash.com/${country.image}?w=500&h=350&fit=crop&q=80&auto=format" 
                alt="${country.name} cuisine" 
                loading="lazy"
                onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&h=350&fit=crop&q=80'"
            >
            <div class="country-card__overlay"></div>
            <span class="country-card__flag">${country.flag}</span>
        </div>
        <div class="country-card__info">
            <h3 class="country-card__name">${country.name}</h3>
            <div class="country-card__meta">
                <span class="country-card__cuisine">${country.cuisine}</span>
                <span>${recipeCount} recipes</span>
            </div>
        </div>
    </article>
    `;
}

export function initCountryCards(container) {
    if (!container) return;

    container.addEventListener('click', (e) => {
        const card = e.target.closest('.country-card');
        if (card) {
            const slug = card.dataset.countrySlug;
            window.location.hash = `#/countries/${slug}`;
        }
    });
}
