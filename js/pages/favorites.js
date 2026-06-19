// ============================================
// AllRecipe — Favorites, Search, About, Contact Pages
// ============================================

import { renderRecipeCard, initRecipeCards } from '../components/recipeCard.js';
import { recipes, getRecipeBySlug } from '../data/recipes.js';
import { store } from '../store.js';
import { searchRecipes } from '../utils/helpers.js';

// ══════════════════════════════════════
// FAVORITES PAGE
// ══════════════════════════════════════

export function renderFavoritesPage() {
    const favSlugs = store.getFavorites();
    const favRecipes = favSlugs.map(slug => getRecipeBySlug(slug)).filter(Boolean);

    return `
    <div class="main-content">
        <div class="container section">
            <div class="breadcrumb">
                <a class="breadcrumb__link" href="#/">Home</a>
                <span class="breadcrumb__separator">›</span>
                <span class="breadcrumb__current">Favorites</span>
            </div>

            <div class="section__header" style="margin-top: var(--space-lg);">
                <h1 style="font-family:var(--font-serif);font-size:var(--text-h1);margin-bottom:var(--space-sm);">
                    ❤️ My Favorites
                </h1>
                <p class="section__subtitle">${favRecipes.length > 0 ? `You have ${favRecipes.length} saved recipes` : 'Save recipes to find them easily later'}</p>
            </div>

            ${favRecipes.length > 0 ? `
                <div class="recipe-grid stagger-children" id="favorites-grid">
                    ${favRecipes.map(r => renderRecipeCard(r)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <div style="font-size:4rem;margin-bottom:var(--space-lg);">💔</div>
                    <h3 class="empty-state__title">No Favorites Yet</h3>
                    <p class="empty-state__description">Start exploring recipes and tap the heart icon to save your favorites here.</p>
                    <a href="#/recipes" class="btn btn--primary">
                        <i data-lucide="compass" style="width:18px;height:18px"></i>
                        Explore Recipes
                    </a>
                </div>
            `}
        </div>
    </div>
    `;
}

export function initFavoritesPage() {
    initRecipeCards(document.getElementById('favorites-grid'));
}

// ══════════════════════════════════════
// SEARCH RESULTS PAGE
// ══════════════════════════════════════

export function renderSearchPage(params, query) {
    const q = query?.q || '';
    const results = q ? searchRecipes(recipes, q) : [];

    return `
    <div class="main-content">
        <div class="container section">
            <div class="breadcrumb">
                <a class="breadcrumb__link" href="#/">Home</a>
                <span class="breadcrumb__separator">›</span>
                <span class="breadcrumb__current">Search</span>
            </div>

            <div class="section__header" style="margin-top: var(--space-lg);">
                <h1 style="font-family:var(--font-serif);font-size:var(--text-h1);margin-bottom:var(--space-sm);">
                    🔍 Search Results
                </h1>
                ${q ? `<p class="section__subtitle">${results.length} results for "${q}"</p>` : '<p class="section__subtitle">Enter a search term to find recipes</p>'}
            </div>

            <!-- Search Bar -->
            <div class="input-group" style="max-width:600px;margin:0 auto var(--space-2xl);">
                <i data-lucide="search" style="width:20px;height:20px" class="input-group__icon"></i>
                <input type="text" class="input input--with-icon input--lg" id="page-search-input" 
                       placeholder="Search recipes, cuisines, ingredients..." value="${q}">
            </div>

            ${q ? (results.length > 0 ? `
                <div class="recipe-grid stagger-children" id="search-results-grid">
                    ${results.map(r => renderRecipeCard(r)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <div style="font-size:3rem;margin-bottom:var(--space-md);">🔍</div>
                    <h3 class="empty-state__title">No Results Found</h3>
                    <p class="empty-state__description">Try searching for a different recipe, cuisine, or ingredient.</p>
                </div>
            `) : ''}
        </div>
    </div>
    `;
}

export function initSearchPage() {
    const input = document.getElementById('page-search-input');
    if (input) {
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const q = input.value.trim();
                if (q) {
                    window.location.hash = `#/search?q=${encodeURIComponent(q)}`;
                }
            }
        });
        input.focus();
    }
    initRecipeCards(document.getElementById('search-results-grid'));
}

// ══════════════════════════════════════
// ABOUT PAGE
// ══════════════════════════════════════

export function renderAboutPage() {
    return `
    <div class="main-content">
        <div class="container section" style="max-width: var(--container-lg);">
            <div class="breadcrumb">
                <a class="breadcrumb__link" href="#/">Home</a>
                <span class="breadcrumb__separator">›</span>
                <span class="breadcrumb__current">About</span>
            </div>

            <div class="text-center" style="margin-top: var(--space-xl); margin-bottom: var(--space-3xl);">
                <h1 style="font-family:var(--font-serif);font-size:var(--text-display);margin-bottom:var(--space-md);line-height:1.1;">
                    Every Recipe Tells<br>A Story 🌍
                </h1>
                <p style="font-size:var(--text-h4);color:var(--color-text-secondary);max-width:700px;margin:0 auto;line-height:var(--leading-normal);font-weight:var(--weight-light);">
                    We believe that food connects cultures, creates memories, and brings people together. Recipe Explorer is your passport to the world's kitchens.
                </p>
            </div>

            <!-- Mission -->
            <div class="two-col reveal" style="margin-bottom: var(--space-3xl);">
                <div>
                    <h2 style="font-family:var(--font-serif);font-size:var(--text-h2);margin-bottom:var(--space-md);">Our Mission</h2>
                    <p style="color:var(--color-text-secondary);line-height:var(--leading-relaxed);margin-bottom:var(--space-md);">
                        Recipe Explorer was born from a simple idea: everyone deserves access to authentic, chef-quality recipes from every corner of the world. We curate and present each recipe with the care and attention it deserves.
                    </p>
                    <p style="color:var(--color-text-secondary);line-height:var(--leading-relaxed);">
                        Our team of food enthusiasts, culinary experts, and home cooks work together to bring you recipes that are not just accurate, but beautiful, approachable, and inspiring.
                    </p>
                </div>
                <div style="border-radius:var(--radius-xl);overflow:hidden;box-shadow:var(--shadow-lg);">
                    <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&h=500&fit=crop&q=80&auto=format" 
                         alt="Chef cooking" loading="lazy" style="width:100%;height:100%;object-fit:cover;">
                </div>
            </div>

            <!-- Values -->
            <div class="reveal" style="margin-bottom: var(--space-3xl);">
                <h2 style="font-family:var(--font-serif);font-size:var(--text-h2);text-align:center;margin-bottom:var(--space-2xl);">Our Values</h2>
                <div class="grid grid--3 stagger-children">
                    <div class="category-card">
                        <div class="category-card__icon">🌿</div>
                        <h4 class="category-card__name">Authenticity</h4>
                        <p style="font-size:var(--text-sm);color:var(--color-text-secondary);text-align:center;line-height:var(--leading-normal);">
                            Every recipe honors its cultural roots and traditional techniques.
                        </p>
                    </div>
                    <div class="category-card">
                        <div class="category-card__icon">✨</div>
                        <h4 class="category-card__name">Quality</h4>
                        <p style="font-size:var(--text-sm);color:var(--color-text-secondary);text-align:center;line-height:var(--leading-normal);">
                            Chef-tested recipes with detailed instructions and pro tips.
                        </p>
                    </div>
                    <div class="category-card">
                        <div class="category-card__icon">🤝</div>
                        <h4 class="category-card__name">Community</h4>
                        <p style="font-size:var(--text-sm);color:var(--color-text-secondary);text-align:center;line-height:var(--leading-normal);">
                            Food brings people together — we celebrate that connection.
                        </p>
                    </div>
                </div>
            </div>

            <!-- Stats -->
            <div class="stats-bar reveal" style="margin-bottom: var(--space-3xl);">
                <div class="stats-bar__item">
                    <span class="stats-bar__number">40+</span>
                    <span class="stats-bar__label">Curated Recipes</span>
                </div>
                <div class="stats-bar__item">
                    <span class="stats-bar__number">12</span>
                    <span class="stats-bar__label">Countries</span>
                </div>
                <div class="stats-bar__item">
                    <span class="stats-bar__number">6</span>
                    <span class="stats-bar__label">Meal Categories</span>
                </div>
                <div class="stats-bar__item">
                    <span class="stats-bar__number">100%</span>
                    <span class="stats-bar__label">Free & Open</span>
                </div>
            </div>
        </div>
    </div>
    `;
}

// ══════════════════════════════════════
// CONTACT PAGE
// ══════════════════════════════════════

export function renderContactPage() {
    return `
    <div class="main-content">
        <div class="container section" style="max-width: var(--container-lg);">
            <div class="breadcrumb">
                <a class="breadcrumb__link" href="#/">Home</a>
                <span class="breadcrumb__separator">›</span>
                <span class="breadcrumb__current">Contact</span>
            </div>

            <div class="text-center" style="margin-top: var(--space-xl); margin-bottom: var(--space-3xl);">
                <h1 style="font-family:var(--font-serif);font-size:var(--text-h1);margin-bottom:var(--space-sm);">
                    Get In Touch 📬
                </h1>
                <p class="section__subtitle">Have a question, recipe suggestion, or just want to say hello? We'd love to hear from you.</p>
            </div>

            <div class="two-col" style="align-items:start;">
                <!-- Contact Form -->
                <div class="reveal">
                    <h2 style="font-family:var(--font-serif);font-size:var(--text-h3);margin-bottom:var(--space-xl);">Send a Message</h2>
                    <form class="contact-form" id="contact-form">
                        <div class="form-group">
                            <label class="form-group__label" for="contact-name">Name</label>
                            <input class="form-group__input" type="text" id="contact-name" placeholder="Your name" required>
                        </div>
                        <div class="form-group">
                            <label class="form-group__label" for="contact-email">Email</label>
                            <input class="form-group__input" type="email" id="contact-email" placeholder="your@email.com" required>
                        </div>
                        <div class="form-group">
                            <label class="form-group__label" for="contact-subject">Subject</label>
                            <select class="form-group__input" id="contact-subject" style="padding:var(--space-sm) var(--space-md);">
                                <option value="">Select a subject</option>
                                <option value="recipe-suggestion">Recipe Suggestion</option>
                                <option value="bug-report">Bug Report</option>
                                <option value="feedback">Feedback</option>
                                <option value="partnership">Partnership</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-group__label" for="contact-message">Message</label>
                            <textarea class="form-group__input form-group__textarea" id="contact-message" placeholder="Your message..." required></textarea>
                        </div>
                        <button class="btn btn--primary btn--lg w-full" type="submit">
                            <i data-lucide="send" style="width:18px;height:18px"></i>
                            Send Message
                        </button>
                    </form>
                </div>

                <!-- FAQ -->
                <div class="reveal" style="animation-delay:100ms;">
                    <h2 style="font-family:var(--font-serif);font-size:var(--text-h3);margin-bottom:var(--space-xl);">FAQ</h2>
                    <div class="accordion" id="faq-accordion">
                        ${[
                            { q: 'Are the recipes free to use?', a: 'Yes! All recipes on Recipe Explorer are completely free. We believe great food should be accessible to everyone.' },
                            { q: 'Can I submit my own recipes?', a: 'We\'d love that! Send us your recipe through the contact form and our team will review it for inclusion.' },
                            { q: 'How do I save recipes?', a: 'Click the heart icon on any recipe card or recipe page to save it to your favorites. They\'re stored locally in your browser.' },
                            { q: 'Do you offer meal planning features?', a: 'Not yet, but it\'s on our roadmap! Stay tuned for exciting updates by subscribing to our newsletter.' },
                            { q: 'Are nutritional values accurate?', a: 'Our nutritional values are estimates based on standard ingredients and portions. For precise dietary needs, please consult a nutritionist.' }
                        ].map((faq, i) => `
                            <div class="accordion__item" id="faq-${i}">
                                <div class="accordion__header" data-faq="${i}">
                                    <span class="accordion__question">${faq.q}</span>
                                    <i data-lucide="chevron-down" style="width:18px;height:18px" class="accordion__icon"></i>
                                </div>
                                <div class="accordion__body">
                                    <p class="accordion__answer">${faq.a}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <!-- Contact Info -->
                    <div style="margin-top:var(--space-2xl);padding:var(--space-xl);background:var(--color-surface);border-radius:var(--radius-lg);box-shadow:var(--shadow-sm);">
                        <h3 style="font-family:var(--font-serif);font-size:var(--text-h4);margin-bottom:var(--space-md);">Other Ways to Reach Us</h3>
                        <div class="flex flex-col gap-md">
                            <div class="flex items-center gap-sm">
                                <i data-lucide="mail" style="width:18px;height:18px;color:var(--color-primary)"></i>
                                <span style="color:var(--color-text-secondary);font-size:var(--text-sm);">hello@recipeexplorer.com</span>
                            </div>
                            <div class="flex items-center gap-sm">
                                <i data-lucide="instagram" style="width:18px;height:18px;color:var(--color-primary)"></i>
                                <span style="color:var(--color-text-secondary);font-size:var(--text-sm);">@recipeexplorer</span>
                            </div>
                            <div class="flex items-center gap-sm">
                                <i data-lucide="twitter" style="width:18px;height:18px;color:var(--color-primary)"></i>
                                <span style="color:var(--color-text-secondary);font-size:var(--text-sm);">@recipeexplorer</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;
}

export function initContactPage() {
    // Contact form
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            window.dispatchEvent(new CustomEvent('showToast', {
                detail: { message: 'Message sent successfully! We\'ll get back to you soon. 📬', type: 'success' }
            }));
            form.reset();
        });
    }

    // FAQ accordion
    document.querySelectorAll('[data-faq]').forEach(header => {
        header.addEventListener('click', () => {
            const id = header.dataset.faq;
            const item = document.getElementById(`faq-${id}`);
            if (item) {
                // Close all others
                document.querySelectorAll('.accordion__item--open').forEach(openItem => {
                    if (openItem !== item) openItem.classList.remove('accordion__item--open');
                });
                item.classList.toggle('accordion__item--open');
            }
        });
    });
}
