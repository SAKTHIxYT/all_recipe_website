// ============================================
// AllRecipe — Recipe Catalog Page
// ============================================

import { renderRecipeCard, initRecipeCards } from '../components/recipeCard.js';
import { renderFilterSidebar, initFilterSidebar } from '../components/hero.js';
import { recipes } from '../data/recipes.js';
import { store } from '../store.js';
import { filterRecipes, sortRecipes, paginate } from '../utils/helpers.js';
import { SORT_OPTIONS, ITEMS_PER_PAGE } from '../utils/constants.js';

let currentPage = 1;
let currentSort = 'default';

export function renderRecipesPage(params, query) {
    currentPage = 1;
    currentSort = 'default';

    // Apply query params as filters
    if (query?.mealType) {
        store.setFilter('mealType', [query.mealType]);
    }

    return `
    <div class="main-content">
        <div class="container section">
            <!-- Page Header -->
            <div class="breadcrumb">
                <a class="breadcrumb__link" href="#/">Home</a>
                <span class="breadcrumb__separator">›</span>
                <span class="breadcrumb__current">Recipes</span>
            </div>

            <div class="section__header-row" style="margin-top: var(--space-lg);">
                <div class="section__header-left">
                    <h1 class="section__title" style="font-size: var(--text-h1);">Recipe Catalog</h1>
                    <p class="section__subtitle">Discover ${recipes.length}+ recipes from around the world</p>
                </div>
                <div class="flex gap-sm items-center">
                    <select id="sort-select" class="input" style="width:180px;padding:var(--space-xs) var(--space-sm);border-radius:var(--radius-md);border:1.5px solid var(--color-border);background:var(--color-surface);">
                        ${SORT_OPTIONS.map(opt => `<option value="${opt.value}">${opt.label}</option>`).join('')}
                    </select>
                </div>
            </div>

            <!-- Layout -->
            <div class="page-with-sidebar">
                <!-- Sidebar Filters -->
                <div class="page-with-sidebar__sidebar" id="filter-container">
                    ${renderFilterSidebar()}
                </div>

                <!-- Recipe Grid -->
                <div class="page-with-sidebar__content">
                    <div id="active-filters" class="flex gap-xs flex-wrap mb-lg"></div>
                    <div id="recipe-count" class="text-secondary mb-md" style="font-size: var(--text-sm);"></div>
                    <div class="recipe-grid" id="recipe-grid"></div>
                    <div id="pagination-container"></div>
                </div>
            </div>
        </div>
    </div>
    `;
}

function updateFilterSidebar() {
    const container = document.getElementById('filter-container');
    if (!container) return;

    container.innerHTML = renderFilterSidebar();
    if (window.lucide) window.lucide.createIcons();

    initFilterSidebar(() => {
        currentPage = 1;
        updateFilterSidebar();
        renderRecipeGrid();
    });
}

export function initRecipesPage() {
    updateFilterSidebar();
    renderRecipeGrid();

    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderRecipeGrid();
        });
    }
}

function renderRecipeGrid() {
    const grid = document.getElementById('recipe-grid');
    const countEl = document.getElementById('recipe-count');
    const paginationEl = document.getElementById('pagination-container');
    const activeFiltersEl = document.getElementById('active-filters');

    if (!grid) return;

    const filters = store.getFilters();
    let filtered = filterRecipes(recipes, filters);
    filtered = sortRecipes(filtered, currentSort);

    const paged = paginate(filtered, currentPage, ITEMS_PER_PAGE);

    // Show count
    if (countEl) {
        countEl.textContent = `Showing ${paged.items.length} of ${paged.totalItems} recipes`;
    }

    // Show active filters
    if (activeFiltersEl) {
        const allFilters = Object.entries(filters).flatMap(([cat, vals]) =>
            vals.map(v => ({ category: cat, value: v }))
        );
        if (allFilters.length > 0) {
            activeFiltersEl.innerHTML = allFilters.map(f => `
                <span class="tag tag--active" data-remove-filter="${f.category}:${f.value}">
                    ${f.value} <i data-lucide="x" style="width:12px;height:12px"></i>
                </span>
            `).join('') + `<button class="btn btn--link btn--sm" id="clear-all-tags">Clear All</button>`;

            // Remove individual filter
            activeFiltersEl.querySelectorAll('[data-remove-filter]').forEach(tag => {
                tag.addEventListener('click', () => {
                    const [cat, val] = tag.dataset.removeFilter.split(':');
                    store.toggleFilter(cat, val);
                    currentPage = 1;
                    renderRecipeGrid();
                    // Re-render filter sidebar
                    const container = document.getElementById('filter-container');
                    if (container) {
                        container.innerHTML = renderFilterSidebar();
                        if (window.lucide) window.lucide.createIcons();
                        initFilterSidebar(() => { currentPage = 1; renderRecipeGrid(); });
                    }
                });
            });

            const clearAll = document.getElementById('clear-all-tags');
            if (clearAll) {
                clearAll.addEventListener('click', () => {
                    store.clearFilters();
                    currentPage = 1;
                    renderRecipeGrid();
                    const container = document.getElementById('filter-container');
                    if (container) {
                        container.innerHTML = renderFilterSidebar();
                        if (window.lucide) window.lucide.createIcons();
                        initFilterSidebar(() => { currentPage = 1; renderRecipeGrid(); });
                    }
                });
            }

            if (window.lucide) window.lucide.createIcons();
        } else {
            activeFiltersEl.innerHTML = '';
        }
    }

    // Render cards
    if (paged.items.length === 0) {
        grid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <div style="font-size:3rem;margin-bottom:var(--space-md)">🔍</div>
                <h3 class="empty-state__title">No Recipes Found</h3>
                <p class="empty-state__description">Try adjusting your filters or search for something different.</p>
                <button class="btn btn--primary" onclick="document.getElementById('clear-filters')?.click()">Clear Filters</button>
            </div>
        `;
    } else {
        grid.innerHTML = paged.items.map(r => renderRecipeCard(r)).join('');
    }

    initRecipeCards(grid);
    if (window.lucide) window.lucide.createIcons();

    // Pagination
    if (paginationEl && paged.totalPages > 1) {
        paginationEl.innerHTML = renderPagination(paged);
        initPagination(paginationEl, paged);
    } else if (paginationEl) {
        paginationEl.innerHTML = '';
    }
}

function renderPagination(paged) {
    let html = '<div class="pagination">';

    html += `<button class="pagination__btn ${!paged.hasPrev ? 'pagination__btn--disabled' : ''}" data-page="${paged.currentPage - 1}">
        <i data-lucide="chevron-left" style="width:16px;height:16px"></i>
    </button>`;

    for (let i = 1; i <= paged.totalPages; i++) {
        if (paged.totalPages > 7) {
            if (i === 1 || i === paged.totalPages || (i >= paged.currentPage - 1 && i <= paged.currentPage + 1)) {
                html += `<button class="pagination__btn ${i === paged.currentPage ? 'pagination__btn--active' : ''}" data-page="${i}">${i}</button>`;
            } else if (i === paged.currentPage - 2 || i === paged.currentPage + 2) {
                html += '<span style="padding: 0 var(--space-xs); color: var(--color-text-tertiary);">...</span>';
            }
        } else {
            html += `<button class="pagination__btn ${i === paged.currentPage ? 'pagination__btn--active' : ''}" data-page="${i}">${i}</button>`;
        }
    }

    html += `<button class="pagination__btn ${!paged.hasNext ? 'pagination__btn--disabled' : ''}" data-page="${paged.currentPage + 1}">
        <i data-lucide="chevron-right" style="width:16px;height:16px"></i>
    </button>`;

    html += '</div>';
    return html;
}

function initPagination(container, paged) {
    container.querySelectorAll('[data-page]').forEach(btn => {
        btn.addEventListener('click', () => {
            const page = parseInt(btn.dataset.page);
            if (page >= 1 && page <= paged.totalPages) {
                currentPage = page;
                renderRecipeGrid();
                document.getElementById('recipe-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}
