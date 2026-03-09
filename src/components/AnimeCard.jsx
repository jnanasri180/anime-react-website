import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

function AnimeCard({ anime }) {
  const { favorites, addToFavorites, removeFromFavorites } = useContext(FavoritesContext);
  const isFavorite = favorites.some((item) => item.mal_id === anime.mal_id);

  const toggleFavorite = (e) => {
    e.stopPropagation(); // Don't trigger other card clicks
    isFavorite ? removeFromFavorites(anime.mal_id) : addToFavorites(anime);
  };

  return (
    <div className="anime-card">
      <div className="image-container">
        <img src={anime.images.webp.large_image_url} alt={anime.title} />
        
        {/* Improved Heart Button */}
        <button 
          className={`favorite-btn ${isFavorite ? "active" : ""}`} 
          onClick={toggleFavorite}
          title={isFavorite ? "Remove from List" : "Add to List"}
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>
        
        {/* Overlay gradient for text readability */}
        <div className="card-overlay"></div>
      </div>
      
      <div className="card-info">
        <h4>{anime.title.length > 20 ? anime.title.slice(0, 20) + "..." : anime.title}</h4>
        <p className="card-meta">⭐️ {anime.score || "N/A"}</p>
      </div>
    </div>
  );
}

export default AnimeCard;