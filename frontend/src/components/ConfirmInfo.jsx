import React from "react";

const ConfirmInfo = ({ artistInfo, userInfo, setStep }) => {
  console.log(artistInfo.name);
  return (
    <div className="p-4 space-y-6">
      <h2 className="text-3xl font-bold">Confirm Entry</h2>
      <div className="space-y-2">
        <p>
          <strong>Name: </strong> {artistInfo.name}{" "}
        </p>
        <p>
          <strong>Description: </strong> {artistInfo.description}
        </p>
        <p>
          <strong>Genre: </strong> {artistInfo.genre}
        </p>
          <p><strong>Image: </strong></p>
          <img src={artistInfo.url} alt={artistInfo.name} height="350px" />
        <div>
          <strong>Top Songs: </strong>
          {Array.isArray(artistInfo.topSongs) ? (
            <ul style={{ marginTop: "0.5rem", paddingLeft: "1.5rem" }}>
              {artistInfo.topSongs.map((song, index) => (
                <li key={index}>{song}</li>
              ))}
            </ul>
          ) : (
            <span>{artistInfo.topSongs}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConfirmInfo;
