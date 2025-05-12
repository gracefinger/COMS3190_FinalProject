import React, { useState, useEffect } from "react";

const AdminToggle = () => {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
        window.scrollTo(0, 0);
      }, []);

  const toggleAdminStatus = async () => {
    try {
      const response = await fetch("http://localhost:8080/admin", {
        method: "PUT", // Changed to PUT
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username }),
      });

      const result = await response.json();

      if (response.ok) {
        setMessage(result.success); // Success message
      } else {
        setMessage(result.error); // Error message
      }
    } catch (err) {
      setMessage("Error occurred while toggling admin status.");
      console.error(err);
    }
  };

  return (
    <div>
      <h3>Toggle Admin Status</h3>
      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={toggleAdminStatus}>Toggle Admin</button>
      {message && <p>{message}</p>}
    </div>
  );
};

export default AdminToggle;
