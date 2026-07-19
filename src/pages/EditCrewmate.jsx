import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import { supabase } from "../client";

function EditCrewmate() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [crewmate, setCrewmate] = useState({
    name: "",
    role: "Warrior",
    weapon: "Sword",
    color: "Red",
    description: "",
  });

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
        setCrewmate({
          name: data.name,
          role: data.role,
          weapon: data.weapon,
          color: data.color,
          description: data.description || "",
        });
      }

      setLoading(false);
    };

    fetchCrewmate();
  }, [id]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setCrewmate((previousCrewmate) => ({
      ...previousCrewmate,
      [name]: value,
    }));
  };

  const selectOption = (attribute, value) => {
    setCrewmate((previousCrewmate) => ({
      ...previousCrewmate,
      [attribute]: value,
    }));
  };

  const updateCrewmate = async (event) => {
    event.preventDefault();

    setErrorMessage("");

    const { error } = await supabase
      .from("crewmates")
      .update({
        name: crewmate.name,
        role: crewmate.role,
        weapon: crewmate.weapon,
        color: crewmate.color,
        description: crewmate.description,
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      setErrorMessage(error.message);
      return;
    }

    navigate(`/crew/${id}`);
  };

  const deleteCrewmate = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${crewmate.name}?`
    );

    if (!confirmed) {
      return;
    }

    setErrorMessage("");

    const { error } = await supabase
      .from("crewmates")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
      setErrorMessage(error.message);
      return;
    }

    navigate("/crew");
  };

  if (loading) {
    return (
      <div className="page">
        <h1>Edit Crewmate</h1>

        <p>Loading crewmate...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <Link
        className="back-link"
        to={`/crew/${id}`}
      >
        Go Back to Crewmate Details
      </Link>

      <h1>Edit {crewmate.name}</h1>

      <p>
        Change this crewmate's information or remove them from the party.
      </p>

      <form
        className="crewmate-form"
        onSubmit={updateCrewmate}
      >
        <div className="form-section">
          <label htmlFor="name">
            Crewmate Name
          </label>

          <input
            id="name"
            name="name"
            type="text"
            value={crewmate.name}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-section">
          <h2>Choose a Role</h2>

          <div className="option-buttons">
            {[
              "Warrior",
              "Mage",
              "Rogue",
              "Healer",
            ].map((role) => (
              <button
                key={role}
                type="button"
                className={
                  crewmate.role === role
                    ? "option-button selected-option"
                    : "option-button"
                }
                onClick={() =>
                  selectOption("role", role)
                }
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        <div className="form-section">
          <h2>Choose a Weapon</h2>

          <div className="option-buttons">
            {[
              "Sword",
              "Staff",
              "Bow",
              "Daggers",
            ].map((weapon) => (
              <button
                key={weapon}
                type="button"
                className={
                  crewmate.weapon === weapon
                    ? "option-button selected-option"
                    : "option-button"
                }
                onClick={() =>
                  selectOption("weapon", weapon)
                }
              >
                {weapon}
              </button>
            ))}
          </div>
        </div>

        <div className="form-section">
          <h2>Choose a Color</h2>

          <div className="option-buttons">
            {[
              "Red",
              "Blue",
              "Green",
              "Purple",
            ].map((color) => (
              <button
                key={color}
                type="button"
                className={
                  crewmate.color === color
                    ? "option-button selected-option"
                    : "option-button"
                }
                onClick={() =>
                  selectOption("color", color)
                }
              >
                {color}
              </button>
            ))}
          </div>
        </div>

        <div className="form-section">
          <label htmlFor="description">
            Description
          </label>

          <textarea
            id="description"
            name="description"
            value={crewmate.description}
            onChange={handleInputChange}
            rows="5"
          />
        </div>

        {errorMessage && (
          <p className="error-message">
            Error: {errorMessage}
          </p>
        )}

        <div className="edit-actions">
          <button
            className="submit-button"
            type="submit"
          >
            Save Changes
          </button>

          <button
            className="delete-button"
            type="button"
            onClick={deleteCrewmate}
          >
            Delete Crewmate
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditCrewmate;