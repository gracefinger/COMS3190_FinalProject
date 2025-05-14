import React, { useState, useEffect} from "react";

const UpdateArtist = ({ setStep, artistInfo, setArtistInfo, userInfo }) => {
  const [formData, setFormData] = useState({
    id: artistInfo.id,
    name: artistInfo.name,
    description: artistInfo.description,
    genre: artistInfo.genre,
    url: artistInfo.url,
    topSongs0: artistInfo.topSongs0,
    topSongs1: artistInfo.topSongs1,
    topSongs2: artistInfo.topSongs2,
    submittedBy: artistInfo.submittedBy,
    adminSubmission: artistInfo.adminSubmission,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleClick = () => {
    setStep("artists");
  };

  const handleSubmit = async (event) => {
    console.log("updating artist...");
    event.preventDefault();

    const url = `http://localhost:8080/artists/${formData.id}`;
    try {
      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Failed to update Artist: ${response.status}`);
      }

      const result = await response.json();
      console.log("Success:", result);

      setArtistInfo(formData);

      alert("Artist updated successfully!");
      setStep("artists");
    } catch (error) {
      console.error("Error:", error);
      alert(`Error updating Artist: ${error.message}`);
    }
  };

  return (
    <>
      <div
        className="container d-flex justify-content-center align-items-center"
        style={{ minHeight: "100vh" }}
      >
        <div className="card shadow col-md-8 col-lg-6 mx-auto">
          <div className="card-header bg-primary text-white">
            <h3 className="text-center mb-0">Update Artist</h3>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Artist Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Artist Name"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="description" className="form-label">
                  Description
                </label>
                <textarea
                  className="form-control"
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Artist Description"
                  rows="3"
                  required
                ></textarea>
              </div>

              <div className="mb-3">
                <label htmlFor="genre" className="form-label">
                  Genre
                </label>
                <select
                  className="form-select"
                  id="genre"
                  name="genre"
                  value={formData.genre}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a genre</option>
                  <option value="alternative">Alternative</option>
                  <option value="country">Country</option>
                  <option value="indie">Indie</option>
                  <option value="rock">Rock</option>
                </select>
              </div>

              <div className="mb-3">
                <label htmlFor="url" className="form-label">
                  Artist Image URL
                </label>
                <input
                  type="url"
                  className="form-control"
                  id="url"
                  name="url"
                  value={formData.url}
                  onChange={handleChange}
                  placeholder="Artist Image URL"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Top Songs</label>
                <input
                  type="text"
                  className="form-control mb-2"
                  name="topSongs0"
                  value={formData.topSongs0}
                  onChange={handleChange}
                  placeholder="#1 Favorite Song by Your Artist"
                  required
                />

                <input
                  type="text"
                  className="form-control mb-2"
                  name="topSongs1"
                  value={formData.topSongs1}
                  onChange={handleChange}
                  placeholder="#2 Favorite Song by Your Artist"
                  required
                />

                <input
                  type="text"
                  className="form-control"
                  name="topSongs2"
                  value={formData.topSongs2}
                  onChange={handleChange}
                  placeholder="#3 Favorite Song by Your Artist"
                  required
                />
              </div>

              <div className="d-flex justify-content-between">
                <button
                  onClick={handleClick}
                  className="btn btn-secondary rounded-pill px-4 py-2 ms-3"
                >
                  <strong>Back</strong>
                </button>
                <button type="submit" className="btn btn-primary px-4 py-2">
                  Update Artist Submission
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default UpdateArtist;
