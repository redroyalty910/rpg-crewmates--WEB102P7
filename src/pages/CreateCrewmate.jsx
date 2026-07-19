import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { supabase } from "../client";

function CreateCrewmate() {
  const navigate = useNavigate();

  const [crewmate, setCrewmate] = useState({
    name: "",
    role: "Warrior",
    weapon: "Sword",
    color: "Red",
    description: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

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

  const createCrewmate = async (event) => {
    event.preventDefault();

    setErrorMessage("");

    const { error } = await supabase
      .from("crewmates")
      .insert({
        name: crewmate.name,
        role: crewmate.role,
        weapon: crewmate.weapon,
        color: crewmate.color,
        description: crewmate.description,
      });

    if (error) {
      console.error(error);
      setErrorMessage(error.message);
      return;
    }

    navigate("/crew");
  };

  return (
    <div className="page">
      <h1>Create a Crewmate</h1>

      <p>
        Recruit a new character for your RPG adventuring party.
      </p>

      <form className="crewmate-form" onSubmit={createCrewmate}>
        <div className="form-section">
          <label htmlFor="name">Crewmate Name</label>

          <input
            id="name"
            name="name"
            type="text"
            value={crewmate.name}
            onChange={handleInputChange}
            placeholder="Enter a character name"
            required
          />
        </div>

        <div className="form-section">
          <h2>Choose a Role</h2>

          <div className="option-buttons">
            {["Warrior", "Mage", "Rogue", "Healer"].map((role) => (
              <button
                key={role}
                type="button"
                className={
                  crewmate.role === role
                    ? "option-button selected-option"
                    : "option-button"
                }
                onClick={() => selectOption("role", role)}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        <div className="form-section">
          <h2>Choose a Weapon</h2>

          <div className="option-buttons">
            {["Sword", "Staff", "Bow", "Daggers"].map((weapon) => (
              <button
                key={weapon}
                type="button"
                className={
                  crewmate.weapon === weapon
                    ? "option-button selected-option"
                    : "option-button"
                }
                onClick={() => selectOption("weapon", weapon)}
              >
                {weapon}
              </button>
            ))}
          </div>
        </div>

        <div className="form-section">
          <h2>Choose a Color</h2>

          <div className="option-buttons">
            {["Red", "Blue", "Green", "Purple"].map((color) => (
              <button
                key={color}
                type="button"
                className={
                  crewmate.color === color
                    ? "option-button selected-option"
                    : "option-button"
                }
                onClick={() => selectOption("color", color)}
              >
                {color}
              </button>
            ))}
          </div>
        </div>

        <div className="form-section">
          <label htmlFor="description">Description</label>

          <textarea
            id="description"
            name="description"
            value={crewmate.description}
            onChange={handleInputChange}
            placeholder="Describe your crewmate..."
            rows="5"
          />
        </div>

        {errorMessage && (
          <p className="error-message">
            Error: {errorMessage}
          </p>
        )}

        <button className="submit-button" type="submit">
          Add Crewmate
        </button>
      </form>
    </div>
  );
}

export default CreateCrewmate;