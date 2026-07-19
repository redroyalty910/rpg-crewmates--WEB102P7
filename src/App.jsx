import { Route, Routes } from "react-router-dom";

import NavBar from "./components/NavBar";

import Home from "./pages/Home";
import CreateCrewmate from "./pages/CreateCrewmate";
import CrewmateGallery from "./pages/CrewmateGallery";
import CrewmateDetails from "./pages/CrewmateDetails";
import EditCrewmate from "./pages/EditCrewmate";

function App() {
  return (
    <>
      <NavBar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/create"
            element={<CreateCrewmate />}
          />

          <Route
            path="/crew"
            element={<CrewmateGallery />}
          />

          <Route
            path="/crew/:id"
            element={<CrewmateDetails />}
          />

          <Route
            path="/crew/:id/edit"
            element={<EditCrewmate />}
          />
        </Routes>
      </main>
    </>
  );
}

export default App;