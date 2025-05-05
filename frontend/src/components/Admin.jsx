import React from "react";

const Admin = () => {
  return (
    <div style={{ fontFamily: "Arial", padding: "2rem" }}>
      <h1>Admin Dashboard</h1>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div
          style={{
            border: "1px solid #ccc",
            padding: "1rem",
            borderRadius: "8px",
          }}
        >
          <h2>Manage Users</h2>
          <p>Here you can manage user accounts, permissions, and roles.</p>
          <button
            style={{
              padding: "0.5rem",
              backgroundColor: "#4CAF50",
              color: "white",
            }}
          >
            View Users
          </button>
        </div>
        <div
          style={{
            border: "1px solid #ccc",
            padding: "1rem",
            borderRadius: "8px",
          }}
        >
          <h2>Manage Content</h2>
          <p>Here you can manage site content, such as posts or pages.</p>
          <button
            style={{
              padding: "0.5rem",
              backgroundColor: "#2196F3",
              color: "white",
            }}
          >
            View Content
          </button>
        </div>
        <div
          style={{
            border: "1px solid #ccc",
            padding: "1rem",
            borderRadius: "8px",
          }}
        >
          <h2>Site Settings</h2>
          <p>Configure site settings like theme, language, and appearance.</p>
          <button
            style={{
              padding: "0.5rem",
              backgroundColor: "#FF9800",
              color: "white",
            }}
          >
            Manage Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default Admin;
