import React, { useState, useEffect } from "react";

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch all users from the backend
    const fetchUsers = async () => {
      try {
        const response = await fetch("http://localhost:8080/getUsers");
        const data = await response.json();
        if (response.ok) {
          setUsers(data); // Users array
        } else {
          throw new Error(data.message || "Failed to load users.");
        }
      } catch (error) {
        setError(error.message);
      }
    };

    fetchUsers();
  }, []);

  // Function to delete a user
  const handleDeleteUser = async (username) => {
    try {
      const response = await fetch(
        `http://localhost:8080/deleteUser/${username}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        alert(`User ${username} deleted successfully`);
        // Refresh the list of users
        setUsers(users.filter((user) => user.username !== username));
      } else {
        const data = await response.json();
        throw new Error(data.message || "Failed to delete user.");
      }
    } catch (error) {
      setError(error.message);
    }
  };

  // Function to make a user an admin
  const handleMakeAdmin = async (username) => {
    try {
      const response = await fetch(
        `http://localhost:8080/makeAdmin/${username}`,
        {
          method: "PATCH",
        }
      );

      if (response.ok) {
        alert(`${username} has been promoted to Admin.`);
        // Refresh the list of users with updated admin status
        setUsers(
          users.map((user) =>
            user.username === username ? { ...user, isAdmin: 1 } : user
          )
        );
      } else {
        const data = await response.json();
        throw new Error(data.message || "Failed to promote user to admin.");
      }
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div style={{ fontFamily: "Arial", padding: "2rem" }}>
      <h1>Admin Dashboard</h1>
      {error && <div style={{ color: "red" }}>{error}</div>}

      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Search by username"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "0.5rem", marginRight: "1rem" }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {users
          .filter((user) =>
            user.username.toLowerCase().includes(searchTerm.toLowerCase())
          )
          .map((user) => (
            <div
              key={user.id}
              style={{
                border: "1px solid #ccc",
                padding: "1rem",
                borderRadius: "8px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <h2>{user.username}</h2>
                <p>{user.isAdmin ? "Admin" : "User"}</p>
              </div>

              <div>
                <button
                  style={{
                    padding: "0.5rem",
                    backgroundColor: "#FF9800",
                    color: "white",
                    marginRight: "1rem",
                  }}
                  onClick={() => handleMakeAdmin(user.username)}
                  disabled={user.isAdmin}
                >
                  Make Admin
                </button>
                <button
                  style={{
                    padding: "0.5rem",
                    backgroundColor: "#F44336",
                    color: "white",
                  }}
                  onClick={() => handleDeleteUser(user.username)}
                >
                  Delete User
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Admin;
