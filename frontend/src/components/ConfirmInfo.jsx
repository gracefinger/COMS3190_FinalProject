import React from "react";

const ConfirmInfo = ({ artistInfo, userInfo, setStep }) => {
  const handleClick = async (event) => {
    console.log(userInfo);
    if (!userInfo.isLoggedIn) {
      alert("You must be logged in to add an artist.");
      return;
    }
    console.log("adding artist...");
    event.preventDefault();
    const url =
      "http://localhost:8080/artists"; 
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(artistInfo),
      });
      if (!response.ok) {
        throw new Error("Failed to add new Artist");
      }
      const result = await response.json();
      console.log("Success:", result);
      alert("Artist added successfully!");
      setStep("artists");
    } catch (error) {
      console.error("Error:", error);
      alert("Error adding Artist");
    }
  };

  /* const checkLoggedIn = async(event) => {
    console.log("...verifying user status");
    event.preventDefault();
    const url =
    `http://localhost:8080/users/${userInfo.username}`; 
    try{
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if(!response.ok){
        const errorText = await response.text();
        throw new Error(`Failed to get user: ${errorText}`);
      }
      const result = await response.json();
      console.log("Success:", result);
    } catch (error) {
      console.error("Error:", error);
      alert(`Error deleting Product: ${error.message}`);
    }
  }; */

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
        <button onClick={handleClick}>Looks good!</button>
      </div>
    </div>
  );
};

export default ConfirmInfo;
