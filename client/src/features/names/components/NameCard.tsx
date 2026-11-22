import { Link } from "react-router";
import type { AllahName } from "../types/name";

interface NameCardProps {
  name: AllahName;
}

function NameCard({ name }: NameCardProps) {
  return (
    <Link
      to={`/names/${name.id}`}
      aria-label={`View details for ${name.transliteration}`}
      className="group block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-900"
    >
      <article
        dir="ltr"
        className="h-full rounded-2xl border border-brand-900/10 bg-white p-6 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-gold-600/40 group-hover:shadow-lg"
      >
        <div className="flex items-center justify-between">
          <span className="flex size-9 items-center justify-center rounded-full bg-cream-100 text-sm font-semibold text-brand-900">
            {String(name.id).padStart(2, "0")}
          </span>

          <span className="h-px w-12 bg-gold-600/40" />
        </div>

        <div
          className="arabic mt-7 text-center text-4xl leading-relaxed text-brand-900 sm:text-5xl"
          dir="rtl"
          lang="ar"
        >
          {name.arabic}
        </div>

        <div className="mt-5 text-center">
          <h3 className="text-lg font-bold text-ink-900">
            {name.transliteration}
          </h3>

          <p className="mt-2 text-sm leading-6 text-ink-900/65">
            {name.meaning}
          </p>
        </div>
      </article>
    </Link>
  );
}

export default NameCard;
