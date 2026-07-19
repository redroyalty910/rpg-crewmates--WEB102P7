import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page">
      <h1>☆ Tim's RPG Party Builder ☆</h1>

      <p>
        Recruit custom characters and assemble your own adventuring party!
      </p>

      <div className="home-buttons">
        <Link className="button" to="/create">
          Create a Crewmate
        </Link>

        <Link className="button secondary-button" to="/crew">
          View My Crew
        </Link>
      </div>
    </div>
  );
}

export default Home;