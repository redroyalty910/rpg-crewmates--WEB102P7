import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="navbar">
      <Link className="logo" to="/">
        RPG Party Builder
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/create">Create</Link>
        <Link to="/crew">My Crew</Link>
      </div>
    </nav>
  );
}

export default NavBar;