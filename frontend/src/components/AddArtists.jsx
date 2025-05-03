import React, { useState } from "react";

const AddArtists = () => {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    description: "",
    genre: "",
    url: "",
    topSongs: [],
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const url = "http://127.0.0.1:8080/addArtist";
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        throw new Error("Failed to add new Artist");
      }
      const result = await response.json();
      console.log("Success:", result);
      alert("Artist added successfully!");
      setFormData({
        id: "",
        name: "",
        description: "",
        genre: "",
        url: "",
        topSongs: [],
      });
    } catch (error) {
      console.error("Error:", error);
      alert("Error adding Artist");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input // don't need an input for id because that should auto-increment when backend is set up
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Artist Name"
          required
        />{" "}
        <br />
        <br />
        <input
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Artist Description"
          required
        />
        <br />
        <br />
        <input //I want this one to be a dropdown
          type="text"
          name="genre"
          value={formData.genre}
          onChange={handleChange}
          placeholder="Genre (Alternative, Country, Indie, or Rock"
          required
        />
        <br />
        <br />
        <textarea
          name="imageUrl"
          value={formData.url}
          onChange={handleChange}
          placeholder="Artist Image URL"
          required
        />
        <br />
        <br />
        <div>
          <input
            type="text"
            name="topSongs"
            value={formData.topSongs}
            onChange={handleChange}
            placeholder="#1 Favorite Song by Your Artist"
            required
          />
          <br />
          <br />
          <input
            type="text"
            name="topSongs"
            value={formData.topSongs}
            onChange={handleChange}
            placeholder="#2 Favorite Song by Your Artist"
            required
          />
          <br />
          <br />
          <input
            type="text"
            name="topSongs"
            value={formData.topSongs}
            onChange={handleChange}
            placeholder="#3 Favorite Song by Your Artist"
            required
          />
          <br />
          <br />
        </div>
        {/* This button should take them to the confirm Artists page and send their entered data */}        
        <button type="submit">Add Artist</button> 
      </form>
    </>
  );
};

export default AddArtists;
