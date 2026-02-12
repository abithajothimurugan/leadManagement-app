import React from "react";

const Header = ({ darkMode, setDarkMode }) => {

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
    };

    return (
        <header className="header">
            <h1 className="logo">Lead Management Dashboard</h1>

            <button className="theme-btn" onClick={toggleDarkMode}>
                {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
        </header>
    );
};

export default Header;
