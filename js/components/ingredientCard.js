// ============================================
// AllRecipe — Ingredient Card Component
// ============================================

import { getRecipesByIngredient } from '../data/recipes.js';

export function renderIngredientCard(ingredient) {
    const recipeCount = getRecipesByIngredient(ingredient.name).length;
    
    return `
    <div class="ingredient-card" data-ingredient-slug="${ingredient.slug}">
        <div class="ingredient-card__image">
            <img 
                src="https://images.unsplash.com/${ingredient.image}?w=200&h=200&fit=crop&q=80&auto=format" 
                alt="${ingredient.name}" 
                loading="lazy"
                onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=200&fit=crop&q=80'"
            >
        </div>
        <h4 class="ingredient-card__name">${ingredient.name}</h4>
        <span class="ingredient-card__count">${recipeCount} recipes</span>
    </div>
    `;
}

export function initIngredientCards(container) {
    if (!container) return;

    container.addEventListener('click', (e) => {
        const card = e.target.closest('.ingredient-card');
        if (card) {
            const slug = card.dataset.ingredientSlug;
            window.location.hash = `#/ingredients/${slug}`;
        }
    });
}
