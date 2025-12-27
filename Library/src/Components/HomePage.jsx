import React from "react";
import { useNavigate, Link } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
  const navigate = useNavigate();

  const modules = [
    {
      id: "employee-add",
      buttonText: "Employee Registration",
      color: "#FF69B4", // vibrant pink
      route: "/employees/add",
      icon: "➕",
    },
    {
      id: "employee-list",
      buttonText: "View Employees",
      color: "#2ecc71", // green
      route: "/employees/list",
      icon: "👥",
    },
    {
      id: "resource-dashboard",
      buttonText: "View Results",
      color: "#FFA500", // orange
      route: "/dashboard",
      icon: "📊",
    },
    {
      id: "borrow-return",
      buttonText: "Return Form",
      color: "#9b59b6", // violet
      route: "/borrow",
      icon: "📦",
    },
    {
      id: "resource-list",
      buttonText: "View List Items",
      color: "#2ecc71", // green
      route: "/resources",
      icon: "📚",
    },
    {
      id: "fine-dashboard",
      buttonText: "View Pending Amount",
      color: "#3498db", // blue
      route: "/fines",
      icon: "💰",
    },
  ];

  return (
    <div className="homepage-container">
      {/* Hero Section */}
      <div className="hero-section">
        <h1>Welcome to Corporate Resource Library Management System</h1>
        <p>Manage resources, employees, borrow/return requests, and monitor fines easily.</p>
      </div>

      {/* Module Buttons Grid */}
      <div className="modules-grid">           
        {modules.map((module) => (
          module.id === 'employee-add' ? (
            <Link
              key={module.id}
              to={module.route}
              className="module-button"
              style={{ backgroundColor: module.color, textDecoration: 'none' }}
              aria-label={`Navigate to ${module.buttonText}`}
            >
              <span className="module-icon">{module.icon}</span>
              <span className="module-text">{module.buttonText}</span>
            </Link>
          ) : (
            <button
              key={module.id}
              className="module-button"
              style={{ backgroundColor: module.color }}
              onClick={() => navigate(module.route)}
              aria-label={`Navigate to ${module.buttonText}`}
            >
              <span className="module-icon">{module.icon}</span>
              <span className="module-text">{module.buttonText}</span>
            </button>
          )
        ))}
      </div>
    </div>
  );
};

export default HomePage;