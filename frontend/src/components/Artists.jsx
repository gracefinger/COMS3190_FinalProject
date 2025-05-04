import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card, Row, Col, Container } from "react-bootstrap";
import Search from "./Search";

const Artists = ({ setStep, selectedGenre, setSelectedGenre, searchTerm, setSearchTerm }) => {
  const [artists, setArtists] = useState([]);
  useEffect(() => {
    getArtists();
  }, []);

  function getArtists() {
    fetch("https://6988e72f-61ad-4091-87d7-e6b7e29f42d7.mock.pstmn.io/Artists") //mock server for now
      .then((response) => response.json())
      .then((data) => {
        setArtists(data);
      })
      .catch((error) => {
        console.error("Error fetching Artists:", error);
      });
  }

  const filtered =
    selectedGenre === "all"
      ? artists.filter((artist) => artist.name.toLowerCase().includes(searchTerm.toLowerCase()))
      : artists.filter((artist) => artist.genre === selectedGenre && artist.name.toLowerCase().includes(searchTerm.toLowerCase()));

  function handleTagClick(tag) {
    setSelectedGenre(tag);
  }

  return (
    <>
      <div>
        <Container>
          <h1>Artists ({filtered.length})</h1>
          <Search onTagClick={handleTagClick} searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
          <Row className="flex g-3">
            {filtered.map((artist) => (
              <Col key={artist.id}>
                <Card>
                  <Card.Img
                    variant="top"
                    src={artist.url}
                    style={{ height: "350px" }}
                    alt={artist.name}
                  />
                  <Card.Body>
                    <Card.Title style={{ fontSize: "18px" }}>
                      {artist.name}
                    </Card.Title>
                    <Card.Text style={{ color: "#000000" }}>
                      {artist.description}
                    </Card.Text>
                    <Card.Text style={{ color: "#000000" }}>
                      <strong>Genre: </strong>
                      {artist.genre}
                    </Card.Text>
                    <div className="mt-2" style={{ color: "#000000" }}>
                      <strong>Top Songs: </strong>
                      {Array.isArray(artist.topSongs) ? (
                        <ul
                          style={{ marginTop: "0.5rem", paddingLeft: "1.5rem" }}
                        >
                          {artist.topSongs.map((song, index) => (
                            <li key={index}>{song}</li>
                          ))}
                        </ul>
                      ) : (
                        <span>{artist.topSongs}</span>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
};
export default Artists;
