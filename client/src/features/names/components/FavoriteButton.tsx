import { Heart } from "lucide-react";

import { useFavorites } from "../context/FavoritesContext";

interface FavoriteButtonProps {
  nameId: number;
  variant?: "compact" | "large";
}

function FavoriteButton({ nameId, variant = "compact" }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();

  const favorite = isFavorite(nameId);

  const isLarge = variant === "large";

  const label = favorite ? "Remove from favourites" : "Add to favourites";

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(nameId)}
      aria-label={label}
      aria-pressed={favorite}
      title={label}
      className={
        isLarge
          ? `inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600 ${
              favorite
                ? "border-red-200 bg-red-50 text-red-600"
                : "border-brand-900/15 bg-white text-brand-900 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            }`
          : `flex size-10 shrink-0 items-center justify-center rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600 ${
              favorite
                ? "bg-red-50 text-red-600"
                : "bg-cream-100 text-brand-900 hover:bg-red-50 hover:text-red-600"
            }`
      }
    >
      <Heart
        size={isLarge ? 19 : 18}
        fill={favorite ? "currentColor" : "none"}
        aria-hidden="true"
      />

      {isLarge && (
        <span>{favorite ? "Saved to Favourites" : "Add to Favourites"}</span>
      )}
    </button>
  );
}

export default FavoriteButton;
