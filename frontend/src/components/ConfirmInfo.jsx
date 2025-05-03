import React from "react";

const ConfirmInfo = ({ artistInfo, userInfo }) => {
  const { id, name, description, genre, url, topSongs } = artistInfo;
  return (
    <div className="p-4 space-y-6">
      <h2 className="text-3xl font-bold">Confirm Entry</h2>
      <div className="space-y-2">
        <p>
          <strong>Name: </strong> {name}{" "}
        </p>
        <p>
          <strong>Description: </strong> {description}
        </p>
        <p>
          <strong>Genre: </strong> {genre}
        </p>
        <p>
          <strong>Image: </strong>
          <img src={url} alt={name} height="350px" />
        </p>
        <div>
          <strong>Top Songs: </strong>
          {Array.isArray(topSongs) ? (
            <ul style={{ marginTop: "0.5rem", paddingLeft: "1.5rem" }}>
              {topSongs.map((song, index) => (
                <li key={index}>{song}</li>
              ))}
            </ul>
          ) : (
            <span>{topSongs}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConfirmInfo;
