import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function AnimeDetails() {
  const { id } = useParams();
  const [anime, setAnime] = useState(null);

  useEffect(() => {
    fetch(`https://api.jikan.moe/v4/anime/${id}`)
      .then((res) => res.json())
      .then((data) => setAnime(data.data));
  }, [id]);

  if (!anime) return <p>Loading...</p>;

  return (
    <div>
      <h1>{anime.title}</h1>

      <img src={anime.images.jpg.image_url} alt={anime.title} />

      <p>{anime.synopsis}</p>

      {/* YouTube Trailer */}
      {anime.trailer?.embed_url && (
        <iframe
          width="560"
          height="315"
          src={anime.trailer.embed_url}
          title="Anime Trailer"
          allowFullScreen
        ></iframe>
      )}
    </div>
  );
}

export default AnimeDetails;