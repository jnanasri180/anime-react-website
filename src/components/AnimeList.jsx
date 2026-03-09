import AnimeCard from "./AnimeCard";
import "./AnimeList.css";

function AnimeList({ title, anime, isTopTen }) {
  if (!anime || anime.length === 0) return null;

  return (
    <div className="anime-section">
      <h2 className="row-title">{title}</h2>
      <div className="anime-row">
        {anime.map((item, index) => (
          <div key={item.mal_id} className="card-wrapper">
            {isTopTen && <span className="rank-number">{index + 1}</span>}
            <AnimeCard anime={item} />
          </div>
        ))}
      </div>
    </div>
  );
}

// THIS LINE IS MISSING IN YOUR CODE:
export default AnimeList;