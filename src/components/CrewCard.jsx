import { Link } from "react-router-dom";

function CrewCard({ crewmate }) {
  return (
    <div className="crew-card">
      <div
        className="crew-color"
        style={{
          backgroundColor: crewmate.color.toLowerCase(),
        }}
      ></div>

      <h2>{crewmate.name}</h2>

      <p>
        <strong>Role:</strong> {crewmate.role}
      </p>

      <p>
        <strong>Weapon:</strong> {crewmate.weapon}
      </p>

      <p>
        <strong>Color:</strong> {crewmate.color}
      </p>

      <div className="card-buttons">
        <Link
          className="card-link"
          to={`/crew/${crewmate.id}`}
        >
          View Details
        </Link>

        <Link
          className="card-link edit-link"
          to={`/crew/${crewmate.id}/edit`}
        >
          Edit
        </Link>
      </div>
    </div>
  );
}

export default CrewCard;