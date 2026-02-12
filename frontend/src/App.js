import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import LeadForm from "./components/LeadForm";
import LeadList from "./components/LeadList";
import LeadDetail from "./components/LeadDetail";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

      <Routes>
        {/* Dashboard */}
        <Route
          path="/"
          element={
            <div className="container">
              <LeadForm />
              <LeadList />
            </div>
          }
        />

        {/* Lead Detail Page */}
        <Route path="/:id" element={<LeadDetail />} />
      </Routes>
    </div>
  );
}

export default App;
