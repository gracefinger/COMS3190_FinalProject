import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Form } from "react-bootstrap";
import { Genres } from "../assets/data/Genres.js";

const Search = ({ onTagClick, searchTerm, setSearchTerm }) => {
  const [activeGenre, setActiveGenre] = useState("all");

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    //console.log(searchTerm);
  };

  const handleTagClick = (tag) => {
    setActiveGenre(tag);
    onTagClick(tag);
  };

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3 mt-3">
        <button
          className={`btn rounded-pill px-4 py-2 ${
            activeGenre === "all" 
              ? "btn-primary" 
              : "btn-secondary"
          }`}
          onClick={() => handleTagClick("all")}
        >
          all
        </button>
        {Genres.map((tag) => (
          <button
            key={tag}
            className={`btn rounded-pill px-4 py-2 ${
              activeGenre === tag 
                ? "btn-primary" 
                : "btn-secondary"
            }`}
            onClick={() => handleTagClick(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
      <div>
        <Form className="mb-3">
          <Form.Group>
            <Form.Control
              type="text"
              placeholder="Search artists..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </Form.Group>
        </Form>
      </div>
    </div>
  );
};

export default Search;