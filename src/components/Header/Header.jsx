import React from "react";
import { FaSearch, FaMoon, FaSun } from "react-icons/fa";

export default function Header({ darkMode, setDarkMode }) {
  return (
    <header className="header">
      <div className="header-search">
        <FaSearch />
        <input type="text" placeholder="Поиск..." />
      </div>

      <div className="header-actions">
        <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
        <div className="header-user">
          <img src="https://i.pravatar.cc/40" alt="user" />
          <span>Admin</span>
        </div>
      </div>
    </header>
  );
}
