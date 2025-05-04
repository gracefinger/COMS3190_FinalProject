import React from "react";
import { Genres } from "../assets/data/Genres.js";

const Search = ({ onTagClick }) => {
  return (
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
  );
};

export default Search;
