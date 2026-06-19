// ============================================
// AllRecipe — Countries & Country Detail Pages
// ============================================

import { renderCountryCard, initCountryCards } from '../components/countryCard.js';
import { renderRecipeCard, initRecipeCards } from '../components/recipeCard.js';
import { renderHero } from '../components/hero.js';
import { countries, getCountryBySlug } from '../data/countries.js';
import { getRecipesByCountry } from '../data/recipes.js';

// ── Countries Directory ──
export function renderCountriesPage() {
    return `
    <div class="main-content">
        ${renderHero({
            title: 'Explore World Cuisines',
            subtitle: 'Journey through 12 countries and discover the authentic flavors, techniques, and stories behind each cuisine.',
            image: 'photo-1414235077428-338989a2e8c0',
            size: 'sm'
        })}

        <section class="section container">
            <div class="section__header reveal">
                <h2 class="section__title">All Countries</h2>
                <p class="section__subtitle">Click on any country to explore its recipes and culinary traditions</p>
            </div>
            <div class="country-grid stagger-children" id="all-countries">
                ${countries.map(c => renderCountryCard(c)).join('')}
            </div>
        </section>
    </div>
    `;
}

export function initCountriesPage() {
    initCountryCards(document.getElementById('all-countries'));
}

// ── Country Detail ──
export function renderCountryDetailPage(params) {
    const country = getCountryBySlug(params.slug);
    if (!country) {
        return `<div class="main-content"><div class="empty-state"><h2 class="empty-state__title">Country Not Found</h2><p class="empty-state__description">The country you're looking for doesn't exist.</p><a href="#/countries" class="btn btn--primary">Browse Countries</a></div></div>`;
    }

    const countryRecipes = getRecipesByCountry(country.name);

    return `
    <div class="main-content">
        ${renderHero({
            title: `${country.flag} ${country.name}`,
            subtitle: country.description,
            image: country.heroImage || country.image,
            size: 'md',
            breadcrumb: `
                <div class="breadcrumb" style="margin-bottom: var(--space-md);">
                    <a class="breadcrumb__link" href="#/" style="color:rgba(255,255,255,0.7)">Home</a>
                    <span class="breadcrumb__separator" style="color:rgba(255,255,255,0.5)">›</span>
                    <a class="breadcrumb__link" href="#/countries" style="color:rgba(255,255,255,0.7)">Countries</a>
                    <span class="breadcrumb__separator" style="color:rgba(255,255,255,0.5)">›</span>
                    <span class="breadcrumb__current" style="color:white">${country.name}</span>
                </div>
            `
        })}

        <section class="section container">
            <!-- Country Highlights -->
            <div class="flex gap-md flex-wrap mb-xl reveal" style="justify-content: center;">
                ${country.highlights.map(h => `<span class="tag">${h}</span>`).join('')}
            </div>

            <!-- Signature Dishes -->
            <div class="text-center mb-xl reveal">
                <p class="text-secondary">
                    <strong>Signature Dishes:</strong> ${country.signatureDish}
                </p>
            </div>

            <!-- Recipes -->
            <div class="section__header-row reveal">
                <div class="section__header-left">
                    <h2 class="section__title">${country.cuisine} Recipes</h2>
                    <p class="section__subtitle">${countryRecipes.length} authentic recipes from ${country.name}</p>
                </div>
            </div>

            ${countryRecipes.length > 0 ? `
                <div class="recipe-grid stagger-children" id="country-recipes">
                    ${countryRecipes.map(r => renderRecipeCard(r)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <div class="empty-state__icon">🍳</div>
                    <h3 class="empty-state__title">Coming Soon</h3>
                    <p class="empty-state__description">We're still adding recipes for ${country.name}. Check back soon!</p>
                </div>
            `}
        </section>
    </div>
    `;
}

export function initCountryDetailPage() {
    initRecipeCards(document.getElementById('country-recipes'));
}
