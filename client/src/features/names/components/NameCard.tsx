import { Link } from "react-router";

import type { AllahName } from "../types/name";

import NameAudioButton from "./NameAudioButton";

import FavoriteButton from "./FavoriteButton";

interface NameCardProps {
  name: AllahName;
}

function NameCard({ name }: NameCardProps) {
  return (
    <article
      dir="ltr"
      className="group h-full rounded-2xl border border-brand-900/10 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-gold-600/50 hover:shadow-xl"
    >
      {/* Number and Action Buttons */}

      <div className="flex items-center justify-between">
        <span
          aria-hidden="true"
          className="flex size-9 items-center justify-center rounded-full bg-cream-100 text-sm font-semibold text-brand-900"
        >
          {String(name.id).padStart(2, "0")}
        </span>

        <div className="flex items-center gap-2">
          <FavoriteButton nameId={name.id} />

          <NameAudioButton name={name} />
        </div>
      </div>

      {/* Name Details */}

      <Link
        to={`/names/${name.id}`}
        aria-label={`View details for ${name.transliteration}`}
        className="block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-900"
      >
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
      </Link>
    </article>
  );
}

export default NameCard;
