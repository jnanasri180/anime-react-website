import { useEffect, useState } from "react";
import AnimeList from "../components/AnimeList";
import Banner from "../components/Banner";

function Home({ searchResults }) {
  const [topTen, setTopTen] = useState([]);
  const [actionAnime, setActionAnime] = useState([]);

  useEffect(() => {
    // Call 1: Immediate
    fetch("https://api.jikan.moe/v4/top/anime?limit=10")
      .then(res => res.json())
      .then(data => setTopTen(data.data || []));

    // Call 2: Delayed by 2 seconds to avoid API ban
    const timer = setTimeout(() => {
      fetch("https://api.jikan.moe/v4/anime?genres=1&limit=15")
        .then(res => res.json())
        .then(data => setActionAnime(data.data || []));
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="home">
      {!searchResults && <Banner />}
      
      {searchResults ? (
        <AnimeList title="Search Results" anime={searchResults} />
      ) : (
        <>
          <AnimeList title="Top 10 Globally" anime={topTen} isTopTen={true} />
          <AnimeList title="Action & Adventure" anime={actionAnime} />
        </>
      )}
    </div>
  );
}

export default Home;