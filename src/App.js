import React, { useState } from "react";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };

  return (
  <div className={`container ${theme}`}>
    <div className="card">
      <h1>Theme Switcher</h1>

      <button onClick={toggleTheme}>
        {theme === "light" ? "Switch to Dark " : "Switch to Light "}
      </button>
    </div>
  </div>
 );
}

export default App;