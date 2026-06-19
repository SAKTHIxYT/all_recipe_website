// ============================================
// AllRecipe — Footer Component
// ============================================

export function renderFooter() {
    const year = new Date().getFullYear();

    return `
    <div class="footer">
        <div class="container">
            <div class="footer__grid">
                <div class="footer__brand">
                    <div class="footer__logo">🍽️ Recipe<span>Explorer</span></div>
                    <p class="footer__description">
                        Discover authentic recipes from around the world. Our curated collection celebrates global cuisines with chef-quality recipes, beautiful photography, and step-by-step guidance.
                    </p>
                    <div class="footer__social">
                        <a class="footer__social-link" href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer"><i data-lucide="instagram" style="width:18px;height:18px"></i></a>
                        <a class="footer__social-link" href="https://twitter.com" aria-label="Twitter" target="_blank" rel="noreferrer"><i data-lucide="twitter" style="width:18px;height:18px"></i></a>
                        <a class="footer__social-link" href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer"><i data-lucide="facebook" style="width:18px;height:18px"></i></a>
                        <a class="footer__social-link" href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noreferrer"><i data-lucide="linkedin" style="width:18px;height:18px"></i></a>
                    </div>
                </div>

                <div class="footer__column">
                    <h4 class="footer__column-title">Explore</h4>
                    <div class="footer__links">
                        <a class="footer__link" href="#/recipes"><i data-lucide="book-open" class="footer__link-icon"></i>All Recipes</a>
                        <a class="footer__link" href="#/countries"><i data-lucide="globe" class="footer__link-icon"></i>Countries</a>
                        <a class="footer__link" href="#/ingredients"><i data-lucide="leaf" class="footer__link-icon"></i>Ingredients</a>
                        <a class="footer__link" href="#/favorites"><i data-lucide="heart" class="footer__link-icon"></i>My Favorites</a>
                    </div>
                </div>

                <div class="footer__column">
                    <h4 class="footer__column-title">Cuisines</h4>
                    <div class="footer__links">
                        <a class="footer__link" href="#/countries/italy"><i data-lucide="chevron-right" class="footer__link-icon"></i>Italian</a>
                        <a class="footer__link" href="#/countries/japan"><i data-lucide="chevron-right" class="footer__link-icon"></i>Japanese</a>
                        <a class="footer__link" href="#/countries/mexico"><i data-lucide="chevron-right" class="footer__link-icon"></i>Mexican</a>
                        <a class="footer__link" href="#/countries/india"><i data-lucide="chevron-right" class="footer__link-icon"></i>Indian</a>
                        <a class="footer__link" href="#/countries/france"><i data-lucide="chevron-right" class="footer__link-icon"></i>French</a>
                        <a class="footer__link" href="#/countries/thailand"><i data-lucide="chevron-right" class="footer__link-icon"></i>Thai</a>
                    </div>
                </div>

                <div class="footer__column">
                    <h4 class="footer__column-title">Company</h4>
                    <div class="footer__links">
                        <a class="footer__link" href="#/about"><i data-lucide="info" class="footer__link-icon"></i>About Us</a>
                        <a class="footer__link" href="#/contact"><i data-lucide="mail" class="footer__link-icon"></i>Contact</a>
                        <a class="footer__link" href="#"><i data-lucide="shield" class="footer__link-icon"></i>Privacy Policy</a>
                        <a class="footer__link" href="#"><i data-lucide="file-text" class="footer__link-icon"></i>Terms of Service</a>
                    </div>
                </div>
            </div>

            <div class="footer__bottom">
                <p class="footer__copyright">© ${year} Recipe Explorer. Crafted with ❤️ for food lovers worldwide.</p>
                <div class="footer__bottom-links">
                    <a class="footer__bottom-link" href="#"><i data-lucide="chevron-right" class="footer__bottom-link-icon"></i>Privacy</a>
                    <a class="footer__bottom-link" href="#"><i data-lucide="chevron-right" class="footer__bottom-link-icon"></i>Terms</a>
                    <a class="footer__bottom-link" href="#"><i data-lucide="chevron-right" class="footer__bottom-link-icon"></i>Sitemap</a>
                </div>
            </div>
        </div>
    </div>
    `;
}
