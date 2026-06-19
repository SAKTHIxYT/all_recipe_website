// ============================================
// AllRecipe — Recipe Detail Page
// ============================================

import { renderRecipeCard, initRecipeCards } from '../components/recipeCard.js';
import { getRecipeBySlug, recipes } from '../data/recipes.js';
import { getCountryByCuisine } from '../data/countries.js';
import { store } from '../store.js';
import { formatTime, getDifficultyClass, getRandomItems } from '../utils/helpers.js';

export function renderRecipeDetailPage(params) {
    const recipe = getRecipeBySlug(params.slug);
    if (!recipe) {
        return `<div class="main-content"><div class="empty-state"><h2 class="empty-state__title">Recipe Not Found</h2><p class="empty-state__description">The recipe you're looking for doesn't exist.</p><a href="#/recipes" class="btn btn--primary">Browse Recipes</a></div></div>`;
    }

    const country = getCountryByCuisine(recipe.cuisine);
    const isFav = store.isFavorite(recipe.slug);
    const totalTime = recipe.prepTime + recipe.cookTime;
    const relatedRecipes = getRandomItems(
        recipes.filter(r => r.slug !== recipe.slug && (r.cuisine === recipe.cuisine || r.mealType === recipe.mealType)),
        4
    );

    return `
    <div class="main-content">
        <!-- Hero Image -->
        <section class="hero hero--md">
            <div class="hero__bg">
                <img src="https://images.unsplash.com/${recipe.image}?w=1600&h=900&fit=crop&q=85&auto=format" 
                     alt="${recipe.title}" loading="eager">
            </div>
            <div class="hero__overlay"></div>
            <div class="hero__content" style="max-width:900px;">
                <div class="breadcrumb" style="margin-bottom: var(--space-md); justify-content: center;">
                    <a class="breadcrumb__link" href="#/" style="color:rgba(255,255,255,0.7)">Home</a>
                    <span class="breadcrumb__separator" style="color:rgba(255,255,255,0.5)">›</span>
                    <a class="breadcrumb__link" href="#/recipes" style="color:rgba(255,255,255,0.7)">Recipes</a>
                    <span class="breadcrumb__separator" style="color:rgba(255,255,255,0.5)">›</span>
                    <span class="breadcrumb__current" style="color:white">${recipe.title}</span>
                </div>
                <div class="flex gap-sm justify-center flex-wrap mb-md">
                    ${country ? `<span class="badge badge--primary" style="background:rgba(255,255,255,0.2);color:white;">${country.flag} ${recipe.country}</span>` : ''}
                    <span class="badge ${getDifficultyClass(recipe.difficulty)}">${recipe.difficulty}</span>
                    ${recipe.dietary?.map(d => `<span class="badge badge--secondary">${d}</span>`).join('') || ''}
                </div>
                <h1 class="hero__title" style="font-size: var(--text-h1);">${recipe.title}</h1>
                <p class="hero__subtitle" style="font-size: var(--text-body);">${recipe.description}</p>
            </div>
        </section>

        <!-- Meta Bar -->
        <div class="container" style="margin-top: -2rem; position: relative; z-index: 2;">
            <div class="recipe-meta-bar">
                <div class="recipe-meta-bar__item">
                    <div class="recipe-meta-bar__icon"><i data-lucide="clock" style="width:20px;height:20px"></i></div>
                    <div>
                        <span class="recipe-meta-bar__label">Prep Time</span>
                        <span class="recipe-meta-bar__value">${formatTime(recipe.prepTime)}</span>
                    </div>
                </div>
                <div class="recipe-meta-bar__item">
                    <div class="recipe-meta-bar__icon"><i data-lucide="flame" style="width:20px;height:20px"></i></div>
                    <div>
                        <span class="recipe-meta-bar__label">Cook Time</span>
                        <span class="recipe-meta-bar__value">${formatTime(recipe.cookTime)}</span>
                    </div>
                </div>
                <div class="recipe-meta-bar__item">
                    <div class="recipe-meta-bar__icon"><i data-lucide="timer" style="width:20px;height:20px"></i></div>
                    <div>
                        <span class="recipe-meta-bar__label">Total</span>
                        <span class="recipe-meta-bar__value">${formatTime(totalTime)}</span>
                    </div>
                </div>
                <div class="recipe-meta-bar__item">
                    <div class="recipe-meta-bar__icon"><i data-lucide="users" style="width:20px;height:20px"></i></div>
                    <div>
                        <span class="recipe-meta-bar__label">Servings</span>
                        <span class="recipe-meta-bar__value">${recipe.servings}</span>
                    </div>
                </div>
                <div class="recipe-meta-bar__actions">
                    <button class="btn ${isFav ? 'btn--primary' : 'btn--secondary'}" id="detail-fav-btn" data-slug="${recipe.slug}">
                        <i data-lucide="heart" style="width:18px;height:18px;${isFav ? 'fill:currentColor' : ''}"></i>
                        ${isFav ? 'Saved' : 'Save'}
                    </button>
                    <button class="btn btn--secondary" onclick="window.print()">
                        <i data-lucide="printer" style="width:18px;height:18px"></i>
                        Print
                    </button>
                </div>
            </div>
        </div>

        <!-- Recipe Content -->
        <section class="section container">
            <div class="recipe-layout">
                <!-- Ingredients -->
                <div class="recipe-layout__ingredients reveal">
                    <div style="background:var(--color-surface);padding:var(--space-xl);border-radius:var(--radius-lg);box-shadow:var(--shadow-sm);">
                        <h2 style="font-family:var(--font-serif);font-size:var(--text-h3);margin-bottom:var(--space-lg);">
                            <i data-lucide="shopping-basket" style="width:24px;height:24px;display:inline;vertical-align:middle;margin-right:var(--space-xs);color:var(--color-primary)"></i>
                            Ingredients
                        </h2>
                        <p style="font-size:var(--text-sm);color:var(--color-text-secondary);margin-bottom:var(--space-md);">
                            For ${recipe.servings} servings — tap to check off
                        </p>
                        <ul class="ingredient-list" id="ingredient-list">
                            ${recipe.ingredients.map((ing, i) => `
                                <li class="ingredient-list__item ${store.isIngredientChecked(recipe.slug, i) ? 'ingredient-list__item--checked' : ''}" data-ingredient-index="${i}" data-recipe-slug="${recipe.slug}">
                                    <span class="ingredient-list__checkbox">
                                        ${store.isIngredientChecked(recipe.slug, i) ? '<i data-lucide="check" style="width:12px;height:12px"></i>' : ''}
                                    </span>
                                    <span class="ingredient-list__amount">${ing.amount}</span>
                                    <span class="ingredient-list__text">${ing.item}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>

                <!-- Instructions -->
                <div class="reveal" style="animation-delay: 100ms;">
                    <h2 style="font-family:var(--font-serif);font-size:var(--text-h3);margin-bottom:var(--space-xl);">
                        <i data-lucide="list-ordered" style="width:24px;height:24px;display:inline;vertical-align:middle;margin-right:var(--space-xs);color:var(--color-primary)"></i>
                        Instructions
                    </h2>
                    <div id="recipe-steps">
                        ${recipe.steps.map((step, i) => `
                            <div class="recipe-step">
                                <div class="recipe-step__number">${i + 1}</div>
                                <div class="recipe-step__content">
                                    <p class="recipe-step__text">${step}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </section>

        <!-- Nutrition -->
        <section class="section container" style="padding-top:0;">
            <div class="reveal">
                <h2 style="font-family:var(--font-serif);font-size:var(--text-h3);margin-bottom:var(--space-xl);">
                    <i data-lucide="bar-chart-3" style="width:24px;height:24px;display:inline;vertical-align:middle;margin-right:var(--space-xs);color:var(--color-primary)"></i>
                    Nutrition per Serving
                </h2>
                <div class="nutrition-grid">
                    <div class="nutrition-item">
                        <span class="nutrition-item__value">${recipe.nutrition.calories}</span>
                        <span class="nutrition-item__label">Calories</span>
                    </div>
                    <div class="nutrition-item">
                        <span class="nutrition-item__value">${recipe.nutrition.protein}</span>
                        <span class="nutrition-item__label">Protein</span>
                    </div>
                    <div class="nutrition-item">
                        <span class="nutrition-item__value">${recipe.nutrition.carbs}</span>
                        <span class="nutrition-item__label">Carbs</span>
                    </div>
                    <div class="nutrition-item">
                        <span class="nutrition-item__value">${recipe.nutrition.fat}</span>
                        <span class="nutrition-item__label">Fat</span>
                    </div>
                    <div class="nutrition-item">
                        <span class="nutrition-item__value">${recipe.nutrition.fiber}</span>
                        <span class="nutrition-item__label">Fiber</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- Chef Tips -->
        ${recipe.chefTips?.length ? `
        <section class="section container" style="padding-top:0;">
            <div class="reveal">
                <h2 style="font-family:var(--font-serif);font-size:var(--text-h3);margin-bottom:var(--space-xl);">
                    💡 Chef Tips
                </h2>
                ${recipe.chefTips.map(tip => `
                    <div class="chef-tip">
                        <span class="chef-tip__icon">💡</span>
                        <p class="chef-tip__text">${tip}</p>
                    </div>
                `).join('')}
            </div>
        </section>
        ` : ''}

        <!-- Related Recipes -->
        ${relatedRecipes.length > 0 ? `
        <section class="section container" style="background-color: var(--color-bg-alt); margin-left: 0; margin-right: 0; max-width: 100%; padding-left: 0; padding-right: 0;">
            <div class="container">
                <div class="section__header reveal">
                    <h2 class="section__title">You Might Also Like</h2>
                    <p class="section__subtitle">More recipes to inspire your next meal</p>
                </div>
                <div class="recipe-grid stagger-children" id="related-recipes">
                    ${relatedRecipes.map(r => renderRecipeCard(r)).join('')}
                </div>
            </div>
        </section>
        ` : ''}
    </div>
    `;
}

export function initRecipeDetailPage() {
    // Favorite button
    const favBtn = document.getElementById('detail-fav-btn');
    if (favBtn) {
        favBtn.addEventListener('click', () => {
            const slug = favBtn.dataset.slug;
            const isNowFav = store.toggleFavorite(slug);
            favBtn.className = `btn ${isNowFav ? 'btn--primary' : 'btn--secondary'}`;
            const icon = favBtn.querySelector('i');
            if (icon) icon.style.fill = isNowFav ? 'currentColor' : 'none';
            favBtn.querySelector('i').nextSibling.textContent = isNowFav ? ' Saved' : ' Save';
            
            window.dispatchEvent(new CustomEvent('showToast', {
                detail: { message: isNowFav ? 'Recipe saved to favorites ❤️' : 'Removed from favorites', type: 'success' }
            }));
        });
    }

    // Ingredient checkboxes
    const ingredientList = document.getElementById('ingredient-list');
    if (ingredientList) {
        ingredientList.addEventListener('click', (e) => {
            const item = e.target.closest('.ingredient-list__item');
            if (item) {
                const index = parseInt(item.dataset.ingredientIndex);
                const slug = item.dataset.recipeSlug;
                store.toggleIngredient(slug, index);
                item.classList.toggle('ingredient-list__item--checked');
                const checkbox = item.querySelector('.ingredient-list__checkbox');
                if (checkbox) {
                    checkbox.innerHTML = item.classList.contains('ingredient-list__item--checked') 
                        ? '<i data-lucide="check" style="width:12px;height:12px"></i>' 
                        : '';
                    if (window.lucide) window.lucide.createIcons();
                }
            }
        });
    }

    // Related recipes
    initRecipeCards(document.getElementById('related-recipes'));
}
