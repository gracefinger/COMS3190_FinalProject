import React, { useState, useEffect } from "react";

const AddArtists = ({
  setStep,
  artistInfo,
  setArtistInfo,
  userInfo: propUserInfo,
}) => {
  const [userInfo, setUserInfo] = useState(propUserInfo || {});

  useEffect(() => {
    if (!propUserInfo || !propUserInfo.username) {
      const storedUser = localStorage.getItem("userInfo");
      if (storedUser) {
        setUserInfo(JSON.parse(storedUser));
      }
    }
  }, [propUserInfo]);

  useEffect(() => {
      window.scrollTo(0, 0);
    }, []);

  const [formData, setFormData] = useState({
    id: 0,
    name: "",
    description: "",
    genre: "",
    url: "",
    topSongs0: "",
    topSongs1: "",
    topSongs2: "",
    submittedBy: userInfo?.username || "",
    adminSubmission: userInfo?.isAdmin || false,
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    console.log({ formData });
    if (userInfo.isLoggedIn) {
      setArtistInfo(formData);
      setStep("confirm");
    } else {
      alert("You must be logged in to add an artist!");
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
            <h3 className="text-center mb-0">Add New Artist</h3>
          </div>
          <div className="card-body">
            <form>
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

              <div className="d-grid">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleSubmit}
                >
                  Add Artist
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddArtists;
