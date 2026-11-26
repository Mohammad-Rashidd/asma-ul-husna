import { Link } from "react-router";

import { ArrowUp, Heart } from "lucide-react";

const currentYear = new Date().getFullYear();

const focusClasses =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      aria-label="Site footer"
      className="border-t border-brand-900/10 bg-sage-100 px-5 pt-16 pb-8 sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link
              to="/"
              aria-label="Asma ul Husna home"
              className={`inline-flex items-center gap-3 ${focusClasses}`}
            >
              <span
                lang="ar"
                dir="rtl"
                className="arabic text-4xl text-brand-900"
                aria-hidden="true"
              >
                الله
              </span>

              <div>
                <p className="text-base font-bold tracking-wider text-brand-900">
                  ASMA UL HUSNA
                </p>

                <p className="text-xs text-ink-900/60">
                  The 99 Beautiful Names
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-7 text-ink-900/65">
              Explore the beautiful names of Allah, discover their meanings and
              listen to their pronunciation. A simple place to learn and
              reflect.
            </p>

            <p
              lang="ar"
              dir="rtl"
              className="arabic mt-7 text-3xl leading-relaxed text-brand-900"
              aria-label="Asma ul Husna"
            >
              أَسْمَاءُ اللَّهِ الْحُسْنَى
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer quick links">
            <h2 className="text-sm font-bold uppercase tracking-widest text-brand-900">
              Quick Links
            </h2>

            <ul className="mt-6 space-y-4">
              <li>
                <Link
                  to="/"
                  className={`text-sm text-ink-900/65 transition-colors hover:text-brand-900 ${focusClasses}`}
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/#names"
                  className={`text-sm text-ink-900/65 transition-colors hover:text-brand-900 ${focusClasses}`}
                >
                  99 Names
                </Link>
              </li>

              <li>
                <Link
                  to="/#about"
                  className={`text-sm text-ink-900/65 transition-colors hover:text-brand-900 ${focusClasses}`}
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/favourites"
                  className={`text-sm text-ink-900/65 transition-colors hover:text-brand-900 ${focusClasses}`}
                >
                  Favourites
                </Link>
              </li>
            </ul>
          </nav>

          {/* Explore Section */}
          <nav aria-label="Footer explore links">
            <h2 className="text-sm font-bold uppercase tracking-widest text-brand-900">
              Explore
            </h2>

            <ul className="mt-6 space-y-4">
              <li>
                <Link
                  to="/#names"
                  className={`text-sm text-ink-900/65 transition-colors hover:text-brand-900 ${focusClasses}`}
                >
                  Discover the Names
                </Link>
              </li>

              <li>
                <Link
                  to="/#names"
                  className={`text-sm text-ink-900/65 transition-colors hover:text-brand-900 ${focusClasses}`}
                >
                  Listen to Recitation
                </Link>
              </li>

              <li>
                <Link
                  to="/#about"
                  className={`text-sm text-ink-900/65 transition-colors hover:text-brand-900 ${focusClasses}`}
                >
                  Our Purpose
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <div
          className="my-10 border-t border-brand-900/15"
          aria-hidden="true"
        />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          {/* Copyright */}
          <p className="text-center text-xs text-ink-900/60 sm:text-left">
            © {currentYear} Asma ul Husna. All rights reserved.
          </p>

          {/* Closing Message */}
          <p className="flex items-center gap-1.5 text-xs text-ink-900/60">
            Made with
            <Heart
              size={13}
              className="text-red-500"
              fill="currentColor"
              aria-hidden="true"
            />
            for learning and reflection.
          </p>

          {/* Back to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
            title="Back to top"
            className={`flex size-10 items-center justify-center rounded-full border border-brand-900/15 bg-white text-brand-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-brand-900 hover:text-white ${focusClasses}`}
          >
            <ArrowUp size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
