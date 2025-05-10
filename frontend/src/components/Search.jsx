import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Form } from "react-bootstrap";
import { Genres } from "../assets/data/Genres.js";

const Search = ({ onTagClick, searchTerm, setSearchTerm }) => {
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    //console.log(searchTerm);
  };

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3 mt-3">
        <button
          className="bg-amber-500 rounded-full text-black px-4 py-2 hover:bg-green-800 hover:text-white"
          onClick={() => onTagClick("all")}
        >
          all
        </button>
        {Genres.map((tag) => (
          <button
            key={tag}
            className="bg-amber-500 rounded-full text-black px-4 py-2 hover:bg-green-800 hover:text-white"
            onClick={() => onTagClick(tag)}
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
