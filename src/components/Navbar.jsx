import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import "./Navbar.css"; 

function Navbar({ setResults }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">AnimeWorld</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/favorites">Favorites</Link>
        </div>
      </div>
      <div className="nav-right">
        {/* Place search here so it's ONLY in the header */}
        <SearchBar setResults={setResults} />
      </div>
    </nav>
  );
}

export default Navbar;