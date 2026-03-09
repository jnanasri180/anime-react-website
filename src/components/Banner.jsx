import { useEffect, useState } from "react";

function Banner() {
  const [anime, setAnime] = useState(null);

  useEffect(() => {
    fetch("https://api.jikan.moe/v4/top/anime")
      .then(res => res.json())
      .then(data => {
        // Safety check: Ensure data exists before picking a random item
        if (data && data.data && data.data.length > 0) {
          const random = data.data[Math.floor(Math.random() * data.data.length)];
          setAnime(random);
        }
      });
  }, []);

  if (!anime) return <div style={{ height: "400px", background: "#111" }}></div>;

  return (
    <div style={{
      height: "500px",
      backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0) 0%, #111 100%), url(${anime.trailer.images.maximum_image_url || anime.images.jpg.large_image_url})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      alignItems: "center",
      paddingLeft: "4%"
    }}>
      <div>
        <h1 style={{ fontSize: "3rem" }}>{anime.title}</h1>
        <p style={{ maxWidth: "500px" }}>{anime.synopsis?.slice(0, 150)}...</p>
      </div>
    </div>
  );
}

export default Banner;