import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import AnimeList from "../components/AnimeList";

function Favorites() {
  const { favorites } = useContext(FavoritesContext);

  return (
    <div style={{ paddingTop: "80px", minHeight: "100vh", background: "#111" }}>
      {favorites.length > 0 ? (
        <AnimeList title="My Favorites" anime={favorites} />
      ) : (
        <div style={{ textAlign: "center", color: "white", padding: "100px" }}>
          <h2>Your list is empty</h2>
          <p>Click the heart on a cartoon to add it here!</p>
        </div>
      )}
    </div>
  );
}

export default Favorites;