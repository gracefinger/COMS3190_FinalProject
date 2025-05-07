import React from "react";

const ConfirmInfo = ({ artistInfo, userInfo, setStep }) => {
  const handleClick = async (event) => {
    console.log("adding artist...");
    event.preventDefault();
    const url =
      "https://6988e72f-61ad-4091-87d7-e6b7e29f42d7.mock.pstmn.io/addArtist"; //mock server for now
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(artistInfo),
      });
      if (!response.ok) {
        throw new Error("Failed to add new Robot");
      }
      const result = await response.json();
      console.log("Success:", result);
      alert("Artist added successfully!");
    } catch (error) {
      console.error("Error:", error);
      alert("Error adding Artist");
    }
    setStep("artists");
  };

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
        <p>
          <strong>Image: </strong>
        </p>
        <img src={artistInfo.url} alt={artistInfo.name} height="350px" />
        <p>
          <strong>No. 1 Fav Song: </strong> {artistInfo.topSongs0}
        </p>
        <p>
          <strong>No. 2 Fav Song: </strong> {artistInfo.topSongs1}
        </p>
        <p>
          <strong>No. 3 Fav Song: </strong> {artistInfo.topSongs2}
        </p>
        {/* <div>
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
        </div> */}
        <button onClick={handleClick}>Looks good!</button>
      </div>
    </div>
  );
};

export default ConfirmInfo;
