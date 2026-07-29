import { Link } from "react-router-dom";
import Container from "../ui/Container";

function Footer() {
  return (
    <footer className="bg-secondary border-t border-border mt-20">
      <Container className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="font-heading text-xl font-bold text-text">
              Ashley Shine
            </Link>
            <p className="mt-3 text-sm text-text/60 leading-relaxed">
              Premium makeup & skincare crafted for your natural glow. Cruelty-free, clean beauty for every shade.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="p-2 rounded-full bg-highlight/50 hover:bg-accent hover:text-white transition-colors text-text/60" aria-label="Instagram">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href="#" className="p-2 rounded-full bg-highlight/50 hover:bg-accent hover:text-white transition-colors text-text/60" aria-label="TikTok">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.88 2.89 2.89 0 01-2.88-2.88 2.89 2.89 0 012.88-2.88c.28 0 .55.04.81.1v-3.5a6.37 6.37 0 00-.81-.05A6.34 6.34 0 003.15 15.7a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.39a8.16 8.16 0 004.76 1.52v-3.4a4.85 4.85 0 01-1-.82z"/></svg>
              </a>
              <a href="#" className="p-2 rounded-full bg-highlight/50 hover:bg-accent hover:text-white transition-colors text-text/60" aria-label="Pinterest">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/></svg>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-4">Shop</h4>
            <ul className="space-y-2">
              <li><Link to="/catalog?category=eye-makeup" className="text-sm text-text/60 hover:text-accent">Eye Makeup</Link></li>
              <li><Link to="/catalog?category=lip-makeup" className="text-sm text-text/60 hover:text-accent">Lip Makeup</Link></li>
              <li><Link to="/catalog?category=face-makeup" className="text-sm text-text/60 hover:text-accent">Face Makeup</Link></li>
              <li><Link to="/catalog?category=makeup-tools" className="text-sm text-text/60 hover:text-accent">Makeup Tools</Link></li>
              <li><Link to="/catalog?category=skin-care" className="text-sm text-text/60 hover:text-accent">Skin Care</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-4">Help</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-text/60 hover:text-accent">Shipping & Returns</a></li>
              <li><a href="#" className="text-sm text-text/60 hover:text-accent">FAQs</a></li>
              <li><a href="#" className="text-sm text-text/60 hover:text-accent">Contact Us</a></li>
              <li><a href="#" className="text-sm text-text/60 hover:text-accent">Size Guide</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-4">Stay in the glow</h4>
            <p className="text-sm text-text/60 mb-3">Get exclusive offers and beauty tips.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-2 text-sm rounded-2xl border border-border bg-background focus:outline-none focus:border-accent"
              />
              <button type="submit" className="btn-primary py-2 px-4 text-sm">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border text-center text-xs text-text/40">
          &copy; {new Date().getFullYear()} Ashley Shine. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
