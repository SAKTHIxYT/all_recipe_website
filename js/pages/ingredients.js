// ============================================
// AllRecipe — Ingredients & Ingredient Detail Pages
// ============================================

import { renderIngredientCard, initIngredientCards } from '../components/ingredientCard.js';
import { renderRecipeCard, initRecipeCards } from '../components/recipeCard.js';
import { ingredients, getIngredientBySlug, getIngredientCategories } from '../data/ingredients.js';
import { getRecipesByIngredient } from '../data/recipes.js';
import { INGREDIENT_CATEGORIES } from '../utils/constants.js';

// ── Ingredients Explorer ──
export function renderIngredientsPage() {
    const categories = getIngredientCategories();

    return `
    <div class="main-content">
        <div class="container section">
            <div class="breadcrumb">
                <a class="breadcrumb__link" href="#/">Home</a>
                <span class="breadcrumb__separator">›</span>
                <span class="breadcrumb__current">Ingredients</span>
            </div>

            <div class="section__header" style="margin-top: var(--space-lg);">
                <h1 style="font-family:var(--font-serif);font-size:var(--text-h1);margin-bottom:var(--space-sm);">Ingredients Explorer</h1>
                <p class="section__subtitle">Find recipes by the ingredients you have. Click any ingredient to see matching recipes.</p>
            </div>

            <!-- Search -->
            <div class="input-group" style="max-width:500px;margin:0 auto var(--space-2xl);">
                <i data-lucide="search" style="width:20px;height:20px" class="input-group__icon"></i>
                <input type="text" class="input input--with-icon input--lg" id="ingredient-search" placeholder="Search ingredients...">
            </div>

            <!-- Categories -->
            ${categories.map(cat => {
                const catIngredients = ingredients.filter(i => i.category === cat);
                const catInfo = INGREDIENT_CATEGORIES.find(c => c.name === cat);
                return `
                <section class="mb-xl reveal">
                    <h2 style="font-family:var(--font-serif);font-size:var(--text-h3);margin-bottom:var(--space-lg);">
                        ${catInfo?.emoji || '🍴'} ${cat}
                    </h2>
                    <div class="ingredient-grid" data-category="${cat}">
                        ${catIngredients.map(i => renderIngredientCard(i)).join('')}
                    </div>
                </section>
                `;
            }).join('')}
        </div>
    </div>
    `;
}

export function initIngredientsPage() {
    // Init card clicks
    document.querySelectorAll('.ingredient-grid').forEach(grid => {
        initIngredientCards(grid);
    });

    // Search
    const searchInput = document.getElementById('ingredient-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            document.querySelectorAll('.ingredient-card').forEach(card => {
                const name = card.querySelector('.ingredient-card__name')?.textContent.toLowerCase() || '';
                card.style.display = !query || name.includes(query) ? '' : 'none';
            });
        });
    }
}

// ── Ingredient Detail ──
export function renderIngredientDetailPage(params) {
    const ingredient = getIngredientBySlug(params.slug);
    if (!ingredient) {
        return `<div class="main-content"><div class="empty-state"><h2 class="empty-state__title">Ingredient Not Found</h2><p class="empty-state__description">The ingredient you're looking for doesn't exist.</p><a href="#/ingredients" class="btn btn--primary">Browse Ingredients</a></div></div>`;
    }

    const matchingRecipes = getRecipesByIngredient(ingredient.name);

    return `
    <div class="main-content">
        <div class="container section">
            <div class="breadcrumb">
                <a class="breadcrumb__link" href="#/">Home</a>
                <span class="breadcrumb__separator">›</span>
                <a class="breadcrumb__link" href="#/ingredients">Ingredients</a>
                <span class="breadcrumb__separator">›</span>
                <span class="breadcrumb__current">${ingredient.name}</span>
            </div>

            <!-- Ingredient Header -->
            <div class="flex items-center gap-xl" style="margin-top:var(--space-xl);margin-bottom:var(--space-2xl);">
                <div style="width:120px;height:120px;border-radius:var(--radius-full);overflow:hidden;box-shadow:var(--shadow-lg);flex-shrink:0;">
                    <img src="https://images.unsplash.com/${ingredient.image}?w=240&h=240&fit=crop&q=80" alt="${ingredient.name}" style="width:100%;height:100%;object-fit:cover;">
                </div>
                <div>
                    <h1 style="font-family:var(--font-serif);font-size:var(--text-h1);margin-bottom:var(--space-xs);">${ingredient.emoji} ${ingredient.name}</h1>
                    <p style="color:var(--color-text-secondary);font-size:var(--text-body);">
                        ${ingredient.category} · Found in ${matchingRecipes.length} recipes
                    </p>
                </div>
            </div>

            <!-- Matching Recipes -->
            <div class="section__header-row reveal">
                <div class="section__header-left">
                    <h2 class="section__title">Recipes with ${ingredient.name}</h2>
                    <p class="section__subtitle">${matchingRecipes.length} recipes feature this ingredient</p>
                </div>
            </div>

            ${matchingRecipes.length > 0 ? `
                <div class="recipe-grid stagger-children" id="ingredient-recipes">
                    ${matchingRecipes.map(r => renderRecipeCard(r)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <div style="font-size:3rem;margin-bottom:var(--space-md)">🍳</div>
                    <h3 class="empty-state__title">No Recipes Yet</h3>
                    <p class="empty-state__description">We don't have any recipes with ${ingredient.name} yet. Check back soon!</p>
                </div>
            `}
        </div>
    </div>
    `;
}

export function initIngredientDetailPage() {
    initRecipeCards(document.getElementById('ingredient-recipes'));
}
