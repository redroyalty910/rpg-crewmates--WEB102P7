import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { supabase } from "../client";
import CrewCard from "../components/CrewCard";

function CrewmateGallery() {
  const [crewmates, setCrewmates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchCrewmates = async () => {
      const { data, error } = await supabase
        .from("crewmates")
        .select("*")
        .order("created_at", {
          ascending: false,
        });

      if (error) {
        console.error(error);
        setErrorMessage(error.message);
      } else {
        setCrewmates(data);
      }

      setLoading(false);
    };

    fetchCrewmates();
  }, []);

  if (loading) {
    return (
      <div className="page">
        <h1>My Crew</h1>
        <p>Loading crewmates...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="gallery-heading">
        <div>
          <h1>My Crew</h1>

          <p>
            Meet the adventurers currently serving in your party.
          </p>
        </div>

        <Link className="button" to="/create">
          Add Another Crewmate
        </Link>
      </div>

      {errorMessage && (
        <p className="error-message">
          Error: {errorMessage}
        </p>
      )}

      {!errorMessage && crewmates.length === 0 && (
        <div className="empty-crew">
          <h2>Your party is empty!</h2>

          <p>
            Create your first crewmate to begin assembling the team.
          </p>

          <Link className="button" to="/create">
            Create a Crewmate
          </Link>
        </div>
      )}

      <div className="crew-grid">
        {crewmates.map((crewmate) => (
          <CrewCard
            key={crewmate.id}
            crewmate={crewmate}
          />
        ))}
      </div>
    </div>
  );
}

export default CrewmateGallery;