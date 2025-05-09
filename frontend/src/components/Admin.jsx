import React, { useState } from "react";

const AdminPage = () => {
  const [artists, setArtists] = useState([
    { id: 1, name: "Artist One" },
    { id: 2, name: "Artist Two" },
    { id: 3, name: "Artist Three" },
  ]);

  const [users, setUsers] = useState([
    { id: 1, name: "User One", isAdmin: false },
    { id: 2, name: "User Two", isAdmin: true },
    { id: 3, name: "User Three", isAdmin: false },
  ]);

  const removeArtist = (artistId) => {
    setArtists(artists.filter((artist) => artist.id !== artistId));
  };

  const addArtist = (artistName) => {
    if (artistName && !artists.some((artist) => artist.name === artistName)) {
      const newArtist = {
        id: artists.length + 1,
        name: artistName,
      };
      setArtists([...artists, newArtist]);
    }
  };

  const toggleAdminStatus = (userId) => {
    setUsers(
      users.map((user) =>
        user.id === userId ? { ...user, isAdmin: !user.isAdmin } : user
      )
    );
  };

  return (
    <div className="container py-5 font-sans">
      <h1 className="mb-4">Admin Page</h1>

      {/* Remove Artist Section */}
      <div className="mb-5">
        <h2>Remove Artist</h2>
        <ul className="list-group">
          {artists.map((artist) => (
            <li
              key={artist.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {artist.name}
              <button
                className="btn btn-danger btn-sm"
                onClick={() => removeArtist(artist.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Add Artist Section */}
      <div className="mb-5">
        <h2>Add Artist</h2>
        <div className="input-group">
          <input
            type="text"
            id="artistName"
            className="form-control"
            placeholder="Enter artist name"
          />
          <button
            className="btn btn-success"
            onClick={() => {
              const artistName = document.getElementById("artistName").value;
              addArtist(artistName);
            }}
          >
            Add Artist
          </button>
        </div>
      </div>

      {/* Manage Users Section */}
      <div>
        <h2>Manage Users</h2>
        <ul className="list-group">
          {users.map((user) => (
            <li
              key={user.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <span>
                {user.name} - {user.isAdmin ? "Admin" : "User"}
              </span>
              <button
                className={`btn btn-sm ${
                  user.isAdmin ? "btn-warning" : "btn-success"
                }`}
                onClick={() => toggleAdminStatus(user.id)}
              >
                {user.isAdmin ? "Remove Admin" : "Give Admin"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminPage;
