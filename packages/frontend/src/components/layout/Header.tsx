import { Link } from "react-router-dom";
import Container from "../ui/Container";
import { useAuth } from "../../context/AuthContext";

function Header() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-secondary/90 backdrop-blur-md border-b border-border">
      <Container>
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-accent">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="currentColor">
                <path d="M14 2C14 2 8 6 8 10C8 14 11 14 14 12C17 14 20 14 20 10C20 6 14 2 14 2Z" opacity="0.6" />
                <path d="M14 8L16 14L14 26L12 14L14 8Z" />
              </svg>
            </span>
            <span className="font-heading text-xl font-bold text-text">
              Ashley Shine
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-text hover:text-accent">
              Home
            </Link>
            <Link to="/catalog" className="text-sm font-medium text-text hover:text-accent">
              Shop
            </Link>
            <Link to="/catalog?category=skin-care" className="text-sm font-medium text-text hover:text-accent">
              Skincare
            </Link>
            <Link to="/catalog?isFeatured=true" className="text-sm font-medium text-text hover:text-accent">
              Bestsellers
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <button className="p-2 rounded-full hover:bg-highlight/50 transition-colors" aria-label="Search">
              <svg className="w-5 h-5 text-text" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
            </button>

            {/* User */}
            <Link to={user ? "/account" : "/login"} className="p-2 rounded-full hover:bg-highlight/50 transition-colors" aria-label="Account">
              {user ? (
                <div className="w-5 h-5 rounded-full bg-accent text-white flex items-center justify-center text-[10px] font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              ) : (
                <svg className="w-5 h-5 text-text" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                </svg>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="p-2 rounded-full hover:bg-highlight/50 transition-colors relative" aria-label="Cart">
              <svg className="w-5 h-5 text-text" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>

            {/* Mobile menu toggle */}
            <button className="md:hidden p-2 rounded-full hover:bg-highlight/50 transition-colors" aria-label="Menu">
              <svg className="w-5 h-5 text-text" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
}

export default Header;
