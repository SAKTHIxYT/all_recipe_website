// ============================================
// AllRecipe — Home Page
// ============================================

import { renderRecipeCard, initRecipeCards } from '../components/recipeCard.js';
import { renderCountryCard, initCountryCards } from '../components/countryCard.js';
import { renderIngredientCard, initIngredientCards } from '../components/ingredientCard.js';
import { renderHero } from '../components/hero.js';
import { getTrendingRecipes, getSeasonalRecipes, recipes } from '../data/recipes.js';
import { countries } from '../data/countries.js';
import { ingredients } from '../data/ingredients.js';
import { MEAL_TYPES } from '../utils/constants.js';
import { getRandomItems } from '../utils/helpers.js';

export function renderHomePage() {
    const trending = getTrendingRecipes(8);
    const seasonal = getSeasonalRecipes(6);
    const featuredCountries = countries.slice(0, 8);
    const popularIngredients = getRandomItems(ingredients.filter(i => ['Proteins', 'Vegetables'].includes(i.category)), 8);

    return `
    <div class="main-content">
        <!-- Hero Section -->
        ${renderHero({
            title: 'Discover Recipes From<br>Around The World',
            subtitle: 'Explore authentic cuisines from 12+ countries. From Italian pasta to Japanese ramen, find your next culinary adventure.',
            image: 'photo-1504674900247-0877df9cc836',
            actions: `
                <a href="#/recipes" class="btn btn--primary btn--lg">
                    <i data-lucide="chef-hat" style="width:20px;height:20px"></i>
                    Explore Recipes
                </a>
                <a href="#/countries" class="btn btn--secondary btn--lg" style="background:rgba(255,255,255,0.15);border-color:rgba(255,255,255,0.3);color:white;">
                    <i data-lucide="globe" style="width:20px;height:20px"></i>
                    Browse Countries
                </a>
            `
        })}

        <!-- Stats Bar -->
        <div class="container" style="margin-top: calc(-1 * var(--space-xl)); position: relative; z-index: 3;">
            <div class="stats-bar reveal">
                <div class="stats-bar__item">
                    <span class="stats-bar__number">${recipes.length}+</span>
                    <span class="stats-bar__label">Recipes</span>
                </div>
                <div class="stats-bar__item">
                    <span class="stats-bar__number">${countries.length}</span>
                    <span class="stats-bar__label">Countries</span>
                </div>
                <div class="stats-bar__item">
                    <span class="stats-bar__number">${ingredients.length}+</span>
                    <span class="stats-bar__label">Ingredients</span>
                </div>
                <div class="stats-bar__item">
                    <span class="stats-bar__number">∞</span>
                    <span class="stats-bar__label">Inspiration</span>
                </div>
            </div>
        </div>

        <!-- Trending Recipes -->
        <section class="section container">
            <div class="section__header-row reveal">
                <div class="section__header-left">
                    <h2 class="section__title">🔥 Trending Recipes</h2>
                    <p class="section__subtitle">The most popular recipes our community is cooking right now</p>
                </div>
                <a href="#/recipes" class="btn btn--secondary btn--sm">
                    View All <i data-lucide="arrow-right" style="width:16px;height:16px"></i>
                </a>
            </div>
            <div class="scroll-row stagger-children" id="trending-recipes">
                ${trending.map(r => `<div style="min-width:320px;max-width:350px;">${renderRecipeCard(r)}</div>`).join('')}
            </div>
        </section>

        <!-- Explore by Country -->
        <section class="section container" style="background-color: var(--color-bg-alt); margin-left: 0; margin-right: 0; max-width: 100%; padding-left: 0; padding-right: 0;">
            <div class="container">
                <div class="section__header-row reveal">
                    <div class="section__header-left">
                        <h2 class="section__title">🌍 Explore by Country</h2>
                        <p class="section__subtitle">Travel the world through flavors — discover cuisines from every corner of the globe</p>
                    </div>
                    <a href="#/countries" class="btn btn--secondary btn--sm">
                        All Countries <i data-lucide="arrow-right" style="width:16px;height:16px"></i>
                    </a>
                </div>
                <div class="country-grid stagger-children" id="country-cards">
                    ${featuredCountries.map(c => renderCountryCard(c)).join('')}
                </div>
            </div>
        </section>

        <!-- Popular Ingredients -->
        <section class="section container">
            <div class="section__header reveal">
                <h2 class="section__title">🥘 Popular Ingredients</h2>
                <p class="section__subtitle">Discover recipes by the ingredients you love</p>
            </div>
            <div class="scroll-row stagger-children" id="ingredient-cards" style="justify-content: center; flex-wrap: wrap;">
                ${popularIngredients.map(i => `<div>${renderIngredientCard(i)}</div>`).join('')}
            </div>
        </section>

        <!-- Seasonal Recipes -->
        <section class="section container">
            <div class="seasonal-banner reveal">
                <div class="seasonal-banner__bg">
                    <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1400&h=500&fit=crop&q=80&auto=format" 
                         alt="Summer grilling" loading="lazy">
                </div>
                <div class="seasonal-banner__overlay"></div>
                <div class="seasonal-banner__content">
                    <span class="seasonal-banner__tag">☀️ Summer Collection</span>
                    <h2 class="seasonal-banner__title">Summer Flavors</h2>
                    <p class="seasonal-banner__text">Fresh, vibrant recipes perfect for warm weather dining — from ceviche to grilled meats and tropical desserts.</p>
                    <a href="#/recipes" class="btn btn--primary">Explore Collection</a>
                </div>
            </div>
            <div class="recipe-grid stagger-children" id="seasonal-recipes">
                ${seasonal.slice(0, 3).map(r => renderRecipeCard(r)).join('')}
            </div>
        </section>

        <!-- Meal Type Categories -->
        <section class="section container" style="background-color: var(--color-bg-alt); margin-left: 0; margin-right: 0; max-width: 100%; padding-left: 0; padding-right: 0;">
            <div class="container">
                <div class="section__header reveal">
                    <h2 class="section__title">🍽️ Browse by Meal Type</h2>
                    <p class="section__subtitle">What are you in the mood for?</p>
                </div>
                <div class="grid grid--3 stagger-children" style="max-width: 900px; margin: 0 auto;" id="meal-type-cards">
                    ${MEAL_TYPES.map(mt => `
                        <div class="category-card" data-meal-type="${mt.name}">
                            <div class="category-card__icon">${mt.emoji}</div>
                            <h4 class="category-card__name">${mt.name}</h4>
                            <span class="category-card__count">${recipes.filter(r => r.mealType === mt.name).length} recipes</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>

        <!-- Newsletter -->
        <section class="section container">
            <div class="newsletter reveal">
                <h2 class="newsletter__title">Get Weekly Recipe Inspiration</h2>
                <p class="newsletter__text">Join our community of food lovers. Receive curated recipes, seasonal picks, and chef tips every week.</p>
                <form class="newsletter__form" onsubmit="event.preventDefault(); window.dispatchEvent(new CustomEvent('showToast', {detail:{message:'Thanks for subscribing! 🎉',type:'success'}}));">
                    <input class="newsletter__input" type="email" placeholder="Enter your email" required>
                    <button class="newsletter__btn" type="submit">Subscribe</button>
                </form>
            </div>
        </section>
    </div>
    `;
}

export function initHomePage() {
    const trendingContainer = document.getElementById('trending-recipes');
    const countryContainer = document.getElementById('country-cards');
    const ingredientContainer = document.getElementById('ingredient-cards');
    const seasonalContainer = document.getElementById('seasonal-recipes');
    const mealTypeContainer = document.getElementById('meal-type-cards');

    initRecipeCards(trendingContainer);
    initRecipeCards(seasonalContainer);
    initCountryCards(countryContainer);
    initIngredientCards(ingredientContainer);

    // Meal type card navigation
    if (mealTypeContainer) {
        mealTypeContainer.addEventListener('click', (e) => {
            const card = e.target.closest('.category-card');
            if (card) {
                const mealType = card.dataset.mealType;
                window.location.hash = `#/recipes?mealType=${encodeURIComponent(mealType)}`;
            }
        });
    }
}
