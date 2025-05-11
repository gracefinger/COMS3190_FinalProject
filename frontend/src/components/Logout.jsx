import React, { useState, useEffect } from "react";

const Logout = ({ setStep }) => {
  const [user, setUser] = useState(null);

  // Fetch the current user when the component mounts
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch("http://localhost:8080/getCurrentUser");
        const data = await response.json();

        if (response.ok) {
          setUser(data.user); // Set the user info if logged in
        } else {
          setUser(null); // Handle no user (not logged in)
        }
      } catch (error) {
        console.error("Error fetching current user:", error);
        setUser(null); // Handle network errors or other issues
      }
    };

    fetchUser();
  }, []);

  // Handle logout (reset session or token)
  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:8080/logout", {
        method: "POST", // Ensure you have this route in the backend
      });

      if (response.ok) {
        alert("You have logged out successfully!");
        setStep("login"); // Redirect to login page after logout
      } else {
        alert("Logout failed. Please try again.");
      }
    } catch (error) {
      console.error("Error during logout:", error);
      alert("An error occurred during logout.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Logout</h2>
      {!user ? (
        <p>Loading...</p>
      ) : user.id ? (
        <>
          <p>User ID: {user.id}</p>
          <button onClick={handleLogout}>Log Out</button>
        </>
      ) : (
        <p>You are not logged in.</p>
      )}
    </div>
  );
};

export default Logout;
