import { useEffect, useState } from "react";

import { Link, useLocation } from "react-router";

import { Heart, Menu, X } from "lucide-react";

import { useFavorites } from "../../features/names/context/FavoritesContext";

const navItems = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "99 Names",
    to: "/#names",
  },
  {
    label: "About",
    to: "/#about",
  },
  {
    label: "Favourites",
    to: "/favourites",
    showCount: true,
  },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { favoriteIds } = useFavorites();

  const location = useLocation();

  // Close mobile menu when route changes

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Handle navigation to homepage sections

  useEffect(() => {
    if (!location.hash) return;

    const targetId = decodeURIComponent(location.hash.slice(1));

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [location.pathname, location.hash]);

  // Render navigation links

  const renderNavItems = (mobile = false) => {
    return navItems.map((item) => (
      <Link
        key={item.label}
        to={item.to}
        onClick={() => setIsMenuOpen(false)}
        className={
          mobile
            ? "flex items-center justify-between text-sm font-medium text-ink-900/80 transition-colors hover:text-brand-900"
            : "flex items-center gap-1 text-sm font-medium text-ink-900/70 transition-colors hover:text-brand-900"
        }
      >
        <span>{item.label}</span>

        {/* Favourite Count */}

        {item.showCount && favoriteIds.length > 0 && (
          <span className="ml-1 inline-flex min-w-5 items-center justify-center rounded-full bg-sage-100 px-1.5 py-0.5 text-[10px] font-bold text-brand-900">
            {favoriteIds.length}
          </span>
        )}
      </Link>
    ));
  };

  return (
    <header className="sticky top-0 z-50 border-b border-brand-900/10 bg-cream-50/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}

        <Link
          to="/"
          onClick={() => setIsMenuOpen(false)}
          className="flex items-center gap-3"
        >
          <span className="arabic text-3xl text-brand-900">الله</span>

          <div>
            <p className="text-sm font-bold tracking-wider text-brand-900">
              ASMA UL HUSNA
            </p>

            <p className="text-xs text-ink-900/60">The 99 Beautiful Names</p>
          </div>
        </Link>

        {/* Desktop Navigation */}

        <div className="hidden items-center gap-8 md:flex">
          {renderNavItems()}
        </div>

        {/* Desktop CTA */}

        <Link
          to="/#names"
          className="hidden items-center gap-2 rounded-full bg-brand-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-800 md:flex"
        >
          <Heart size={16} />
          Explore Names
        </Link>

        {/* Mobile Menu Button */}

        <button
          type="button"
          onClick={() => setIsMenuOpen((previous) => !previous)}
          className="rounded-lg p-2 text-brand-900 transition-colors hover:bg-cream-100 md:hidden"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}

      <div
        id="mobile-navigation"
        className={`${
          isMenuOpen ? "block" : "hidden"
        } border-t border-brand-900/10 bg-cream-50 px-6 py-5 md:hidden`}
      >
        <div className="flex flex-col gap-5">
          {/* Mobile Navigation Links */}

          {renderNavItems(true)}

          {/* Mobile CTA */}

          <Link
            to="/#names"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center justify-center gap-2 rounded-full bg-brand-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-800"
          >
            <Heart size={16} />
            Explore Names
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
