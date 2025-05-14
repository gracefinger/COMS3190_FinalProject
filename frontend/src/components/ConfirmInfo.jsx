import { useEffect } from "react";

const ConfirmInfo = ({ artistInfo, userInfo, setStep }) => {
  const handleClick = async (event) => {
    console.log("adding artist...");
    event.preventDefault();
    const url = "http://localhost:8080/artists";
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

  const handleBack = () => {
    setStep("add");
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div
        className="container d-flex justify-content-center align-items-center"
      >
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
            <button
              onClick={handleBack}
              className="btn btn-secondary rounded-pill px-4 py-2 ms-3"
            >
              <strong>Back</strong>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConfirmInfo;
