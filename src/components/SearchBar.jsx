import { useState } from "react";

function SearchBar({ setResults }) {
  const [query, setQuery] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) {
      setResults(null); // Shows the original categories if search is empty
      return;
    }
    
    // Fetching search results from Jikan API
    const res = await fetch(`https://api.jikan.moe/v4/anime?q=${query}&limit=20`);
    const data = await res.json();
    setResults(data.data); // Sending results back to Home.jsx
  };

  return (
    <form onSubmit={handleSearch} style={{ margin: "20px 4%" }}>
      <input
        type="text"
        placeholder="Search for cartoons..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          background: "#222",
          color: "white",
          border: "1px solid #444",
          padding: "10px 20px",
          width: "300px",
          borderRadius: "20px",
          outline: "none"
        }}
      />
    </form>
  );
}

export default SearchBar;