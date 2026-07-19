import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { supabase } from "../client";

function CrewmateDetails() {
  const { id } = useParams();

  const [crewmate, setCrewmate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchCrewmate = async () => {
      const { data, error } = await supabase
        .from("crewmates")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error(error);
        setErrorMessage(error.message);
      } else {
        setCrewmate(data);
      }

      setLoading(false);
    };

    fetchCrewmate();
  }, [id]);

  if (loading) {
    return (
      <div className="page">
        <h1>Crewmate Details</h1>

        <p>Loading crewmate...</p>
      </div>
    );
  }

  if (errorMessage || !crewmate) {
    return (
      <div className="page">
        <h1>Crewmate Not Found</h1>

        <p className="error-message">
          {errorMessage || "This crewmate does not exist."}
        </p>

        <Link className="button" to="/crew">
          Return to My Crew
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <Link className="back-link" to="/crew">
        ← Back to My Crew
      </Link>

      <div className="details-card">
        <div
          className="details-color"
          style={{
            backgroundColor: crewmate.color.toLowerCase(),
          }}
        ></div>

        <p className="crewmate-number">
          Crewmate #{crewmate.id}
        </p>

        <h1>{crewmate.name}</h1>

        <div className="details-information">
          <div className="details-item">
            <span>Role</span>
            <strong>{crewmate.role}</strong>
          </div>

          <div className="details-item">
            <span>Weapon</span>
            <strong>{crewmate.weapon}</strong>
          </div>

          <div className="details-item">
            <span>Color</span>
            <strong>{crewmate.color}</strong>
          </div>
        </div>

        <div className="description-section">
          <h2>Description</h2>

          <p>
            {crewmate.description ||
              "This crewmate does not have a description yet."}
          </p>
        </div>

        <div className="details-buttons">
          <Link
            className="button"
            to={`/crew/${crewmate.id}/edit`}
          >
            Edit Crewmate
          </Link>

          <Link
            className="button secondary-button"
            to="/crew"
          >
            View Entire Crew
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CrewmateDetails;