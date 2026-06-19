// ============================================
// AllRecipe — Hash-based SPA Router
// ============================================

export class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = null;
        this.beforeEach = null;
        this.afterEach = null;
    }

    /**
     * Register a route
     * @param {string} path - Route path (e.g., 'recipes/:slug')
     * @param {Function} handler - Async function that returns HTML string
     */
    on(path, handler) {
        this.routes[path] = handler;
        return this;
    }

    /**
     * Parse hash into route and params
     */
    parseHash(hash) {
        const cleanHash = hash.replace(/^#\/?/, '').replace(/\/$/, '') || '';
        const segments = cleanHash.split('/').filter(Boolean);

        // Try exact match first
        if (this.routes[cleanHash]) {
            return { path: cleanHash, params: {}, query: this.parseQuery() };
        }

        // Try parameterized routes
        for (const routePath of Object.keys(this.routes)) {
            const routeSegments = routePath.split('/').filter(Boolean);
            
            if (routeSegments.length !== segments.length) continue;

            const params = {};
            let match = true;

            for (let i = 0; i < routeSegments.length; i++) {
                if (routeSegments[i].startsWith(':')) {
                    params[routeSegments[i].slice(1)] = decodeURIComponent(segments[i]);
                } else if (routeSegments[i] !== segments[i]) {
                    match = false;
                    break;
                }
            }

            if (match) {
                return { path: routePath, params, query: this.parseQuery() };
            }
        }

        return null;
    }

    /**
     * Parse query string from hash
     */
    parseQuery() {
        const hash = window.location.hash;
        const queryIndex = hash.indexOf('?');
        if (queryIndex === -1) return {};
        
        const queryString = hash.slice(queryIndex + 1);
        const params = new URLSearchParams(queryString);
        const query = {};
        for (const [key, value] of params) {
            query[key] = value;
        }
        return query;
    }

    /**
     * Navigate to a route
     */
    navigate(path) {
        window.location.hash = `#/${path}`;
    }

    /**
     * Start listening for route changes
     */
    start() {
        const handleRoute = async () => {
            const hash = window.location.hash;
            const route = this.parseHash(hash);

            if (!route) {
                // 404 - redirect to home
                this.navigate('');
                return;
            }

            if (this.beforeEach) {
                const canProceed = await this.beforeEach(route, this.currentRoute);
                if (!canProceed) return;
            }

            const previousRoute = this.currentRoute;
            this.currentRoute = route;

            const handler = this.routes[route.path];
            if (handler) {
                const app = document.getElementById('app');
                
                // Page exit animation
                app.classList.add('page-exit');
                await new Promise(r => setTimeout(r, 150));
                app.classList.remove('page-exit');
                
                // Render new page
                const content = await handler(route.params, route.query);
                app.innerHTML = content;
                app.classList.add('page-enter');
                
                // Remove animation class
                setTimeout(() => app.classList.remove('page-enter'), 400);

                // Scroll to top
                window.scrollTo({ top: 0, behavior: 'instant' });

                // Re-initialize Lucide icons
                if (window.lucide) {
                    window.lucide.createIcons();
                }

                // Update document title
                this.updateTitle(route);

                // Trigger reveal animations
                this.initRevealAnimations();

                // Update active nav links
                this.updateActiveLinks(route);
            }

            if (this.afterEach) {
                this.afterEach(route, previousRoute);
            }
        };

        window.addEventListener('hashchange', handleRoute);
        window.addEventListener('load', handleRoute);
        
        // Initial route
        if (!window.location.hash) {
            window.location.hash = '#/';
        }
        handleRoute();
    }

    /**
     * Update page title based on route
     */
    updateTitle(route) {
        const titles = {
            '': 'Home',
            'countries': 'Explore Countries',
            'countries/:slug': route.params?.slug ? this.formatSlug(route.params.slug) : 'Country',
            'recipes': 'Recipe Catalog',
            'recipes/:slug': route.params?.slug ? this.formatSlug(route.params.slug) : 'Recipe',
            'ingredients': 'Ingredients Explorer',
            'ingredients/:slug': route.params?.slug ? this.formatSlug(route.params.slug) : 'Ingredient',
            'favorites': 'My Favorites',
            'search': 'Search Results',
            'about': 'About Us',
            'contact': 'Contact'
        };

        const pageTitle = titles[route.path] || 'Page';
        document.title = `${pageTitle} — Recipe Explorer | Discover World Cuisines`;
    }

    /**
     * Format slug to title case
     */
    formatSlug(slug) {
        return slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }

    /**
     * Initialize Intersection Observer for reveal animations
     */
    initRevealAnimations() {
        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');
        
        if (!revealElements.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => observer.observe(el));
    }

    /**
     * Update active state on nav links
     */
    updateActiveLinks(route) {
        // Desktop nav
        document.querySelectorAll('.navbar__link').forEach(link => {
            link.classList.remove('navbar__link--active');
            const href = link.getAttribute('data-route');
            if (href === route.path || (route.path.startsWith(href) && href !== '')) {
                link.classList.add('navbar__link--active');
            }
        });

        // Mobile nav
        document.querySelectorAll('.mobile-nav__item').forEach(item => {
            item.classList.remove('mobile-nav__item--active');
            const href = item.getAttribute('data-route');
            if (href === route.path || (route.path.startsWith(href) && href !== '')) {
                item.classList.add('mobile-nav__item--active');
            }
        });
    }
}

export const router = new Router();
