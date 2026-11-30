import { Search, X } from "lucide-react";

interface NameSearchProps {
  query: string;
  onQueryChange: (value: string) => void;
}

function NameSearch({ query, onQueryChange }: NameSearchProps) {
  const focusClasses =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600";

  return (
    <div
      role="search"
      aria-label="Search the 99 names"
      className="mx-auto mt-10 flex max-w-2xl items-center gap-3 rounded-full border border-brand-900/15 bg-white px-5 py-3.5 shadow-sm transition-all focus-within:border-gold-600 focus-within:shadow-md"
    >
      <Search
        size={20}
        aria-hidden="true"
        className="shrink-0 text-brand-900/60"
      />

      <input
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search Arabic name, English name or meaning..."
        aria-label="Search the 99 names of Allah"
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent text-sm text-ink-900 outline-none placeholder:text-ink-900/40 sm:text-base"
      />

      {query && (
        <button
          type="button"
          onClick={() => onQueryChange("")}
          aria-label="Clear search"
          title="Clear search"
          className={`flex size-8 shrink-0 items-center justify-center rounded-full text-ink-900/50 transition-colors hover:bg-cream-100 hover:text-brand-900 ${focusClasses}`}
        >
          <X size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default NameSearch;
