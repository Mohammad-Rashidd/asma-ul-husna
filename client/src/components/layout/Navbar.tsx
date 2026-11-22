import { useState } from "react";
import { Heart, Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "99 Names", href: "#names" },
  { label: "About", href: "#about" },
  { label: "Favourites", href: "#favourites" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-900/10 bg-cream-50/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}

        <a href="#home" className="flex items-center gap-3">
          <span className="arabic text-3xl text-brand-900">الله</span>

          <div>
            <p className="text-sm font-bold tracking-wider text-brand-900">
              ASMA UL HUSNA
            </p>

            <p className="text-xs text-ink-900/60">The 99 Beautiful Names</p>
          </div>
        </a>

        {/* Desktop Navigation */}

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-ink-900/70 transition-colors hover:text-brand-900"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}

        <a
          href="#names"
          className="hidden items-center gap-2 rounded-full bg-brand-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-800 md:flex"
        >
          <Heart size={16} />
          Explore Names
        </a>

        {/* Mobile Menu Button */}

        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-lg p-2 text-brand-900 hover:bg-cream-100 md:hidden"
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
        className={`${isMenuOpen ? "block" : "hidden"} border-t border-brand-900/10 bg-cream-50 px-6 py-5 md:hidden`}
      >
        <div className="flex flex-col gap-5">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-sm font-medium text-ink-900/80 transition-colors hover:text-brand-900"
            >
              {item.label}
            </a>
          ))}

          <a
            href="#names"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center justify-center gap-2 rounded-full bg-brand-900 px-6 py-3 text-sm font-medium text-white"
          >
            <Heart size={16} />
            Explore Names
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
