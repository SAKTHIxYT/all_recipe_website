// ============================================
// AllRecipe — Recipe Card Component
// ============================================

import { store } from '../store.js';
import { formatTime, getDifficultyClass } from '../utils/helpers.js';

export function renderRecipeCard(recipe, options = {}) {
    const { featured = false, horizontal = false } = options;
    const isFav = store.isFavorite(recipe.slug);
    const totalTime = recipe.prepTime + recipe.cookTime;
    const extraClass = featured ? 'recipe-card--featured' : horizontal ? 'recipe-card--horizontal' : '';

    return `
    <article class="recipe-card ${extraClass} hover-lift" data-recipe-slug="${recipe.slug}">
        <div class="recipe-card__image img-zoom">
            <img 
                src="https://images.unsplash.com/${recipe.image}?w=600&h=400&fit=crop&q=80&auto=format" 
                alt="${recipe.title}" 
                loading="lazy"
                onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop&q=80'"
            >
            <div class="recipe-card__badges">
                <span class="badge ${getDifficultyClass(recipe.difficulty)}">${recipe.difficulty}</span>
                ${recipe.dietary?.length ? `<span class="badge badge--secondary">${recipe.dietary[0]}</span>` : ''}
            </div>
            <button class="recipe-card__fav-btn ${isFav ? 'recipe-card__fav-btn--active' : ''}" 
                    data-fav-slug="${recipe.slug}" 
                    aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}"
                    onclick="event.stopPropagation()">
                <i data-lucide="${isFav ? 'heart' : 'heart'}" style="width:18px;height:18px;${isFav ? 'fill:currentColor' : ''}"></i>
            </button>
        </div>
        <div class="recipe-card__content">
            <div class="recipe-card__country">
                <span class="recipe-card__country-flag">${getCountryFlag(recipe.country)}</span>
                ${recipe.country} · ${recipe.cuisine}
            </div>
            <h3 class="recipe-card__title">${recipe.title}</h3>
            <p class="recipe-card__description">${recipe.description}</p>
            <div class="recipe-card__meta">
                <span class="recipe-card__meta-item">
                    <i data-lucide="clock" style="width:14px;height:14px"></i>
                    ${formatTime(totalTime)}
                </span>
                <span class="recipe-card__meta-item">
                    <i data-lucide="users" style="width:14px;height:14px"></i>
                    ${recipe.servings} servings
                </span>
                <span class="recipe-card__meta-item">
                    <i data-lucide="flame" style="width:14px;height:14px"></i>
                    ${recipe.nutrition.calories} cal
                </span>
            </div>
        </div>
    </article>
    `;
}

function getCountryFlag(country) {
    const flags = {
        'Italy': '🇮🇹', 'Japan': '🇯🇵', 'Mexico': '🇲🇽', 'India': '🇮🇳',
        'France': '🇫🇷', 'Thailand': '🇹🇭', 'Morocco': '🇲🇦', 'Peru': '🇵🇪',
        'Greece': '🇬🇷', 'South Korea': '🇰🇷', 'China': '🇨🇳', 'Turkey': '🇹🇷'
    };
    return flags[country] || '🌍';
}

export function initRecipeCards(container) {
    if (!container) return;

    // Navigate to recipe detail on card click
    container.addEventListener('click', (e) => {
        const card = e.target.closest('.recipe-card');
        const favBtn = e.target.closest('.recipe-card__fav-btn');
        
        if (favBtn) {
            e.preventDefault();
            e.stopPropagation();
            const slug = favBtn.dataset.favSlug;
            const isNowFav = store.toggleFavorite(slug);
            
            // Visual feedback
            favBtn.classList.toggle('recipe-card__fav-btn--active', isNowFav);
            const icon = favBtn.querySelector('i');
            if (icon) {
                icon.style.fill = isNowFav ? 'currentColor' : 'none';
            }
            favBtn.classList.add('animate-pop');
            setTimeout(() => favBtn.classList.remove('animate-pop'), 300);

            // Toast
            window.dispatchEvent(new CustomEvent('showToast', {
                detail: {
                    message: isNowFav ? 'Added to favorites ❤️' : 'Removed from favorites',
                    type: isNowFav ? 'success' : 'default'
                }
            }));
            return;
        }

        if (card) {
            const slug = card.dataset.recipeSlug;
            window.location.hash = `#/recipes/${slug}`;
        }
    });
}
