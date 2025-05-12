import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card, Row, Col, Container, Tabs, Tab, Button } from "react-bootstrap";
import Search from "./Search";

const Artists = ({
  setStep,
  selectedGenre,
  setSelectedGenre,
  artistInfo,
  setArtistInfo,
  userInfo,
  searchTerm,
  setSearchTerm,
  setUserInfo, // Add setUserInfo to reset user info on logout
}) => {
  const [artists, setArtists] = useState([]);
  const [activeTab, setActiveTab] = useState("admin"); // Default to admin tab

  useEffect(() => {
    getArtists();
    setSelectedGenre("all");
    window.scrollTo(0, 0);
  }, []);


  function getArtists() {
    fetch("http://localhost:8080/artists")
      .then((response) => response.json())
      .then((data) => {
        setArtists(data);
      })
      .catch((error) => {
        console.error("Error fetching Artists:", error);
      });
  }

  // Filter artists by admin vs user submissions
  const adminArtists = artists.filter((artist) => artist.adminSubmission === 1);
  const userArtists = artists.filter((artist) => artist.adminSubmission !== 1);

  // Apply genre and search filters
  const filterArtistsByGenreAndSearch = (artistsList) => {
    return selectedGenre === "all"
      ? artistsList.filter((artist) =>
          artist.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : artistsList.filter(
          (artist) =>
            artist.genre === selectedGenre &&
            artist.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
  };

  const filteredAdminArtists = filterArtistsByGenreAndSearch(adminArtists);
  const filteredUserArtists = filterArtistsByGenreAndSearch(userArtists);

  function handleTagClick(tag) {
    setSelectedGenre(tag);
  }

  function handleUpdate(artist) {
    if (artist.submittedBy !== userInfo.username) {
      alert("You cannot update another user's artist.");
      return;
    }
    setArtistInfo(artist);
    setStep("update");
  }

  const handleDelete = async (artist) => {
    if (artist.submittedBy !== userInfo.username) {
      alert("You cannot delete another user's artist.");
      return;
    }
    if (!window.confirm(`Are you sure you want to delete ${artist.name}?`)) {
      return;
    }
    console.log("Deleting artist:", artist.id);
    const url = `http://localhost:8080/artists/${artist.id}`;
    try {
      const response = await fetch(url, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to delete artist: ${errorText}`);
      }
      const result = await response.json();
      console.log("Success:", result);
      alert("Artist deleted successfully!");
      getArtists();
    } catch (error) {
      console.error("Error:", error);
      alert(`Error deleting artist: ${error.message}`);
    }
  };

  const handleLogout = async () => {
    try {
      // Notify the backend of the logout
      await fetch("http://localhost:8080/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: userInfo.username }),
      });

      // Clear user info from state and localStorage
      setUserInfo(null); // Reset user state
      localStorage.removeItem("userInfo"); // Remove from localStorage
      alert("Logged out successfully!");
    } catch (err) {
      console.error("Error during logout:", err);
      alert("Error logging out. Please try again.");
    }
  };

  // Artist card component for reuse
  const ArtistCard = ({ artist }) => (
    <Col key={artist.id} xs={12} sm={6} md={4} lg={3}>
      <Card className="h-100">
        <Card.Img
          variant="top"
          src={artist.url}
          style={{ height: "250px", objectFit: "cover" }}
          alt={artist.name}
        />
        <Card.Body>
          <Card.Title style={{ fontSize: "18px" }}>{artist.name}</Card.Title>
          <Card.Text style={{ color: "#000000" }}>
            {artist.description}
          </Card.Text>
          <Card.Text style={{ color: "#000000" }}>
            <strong>Genre: </strong>
            {artist.genre}
          </Card.Text>
          <div className="mt-2" style={{ color: "#000000" }}>
            <strong>Top Songs: </strong>
            <p>
              <span>{artist.topSongs0}</span>
              <br />
              <span>{artist.topSongs1}</span>
              <br />
              <span>{artist.topSongs2}</span>
            </p>
          </div>
          <Card.Text style={{ color: "#000000" }}>
            <strong>Submitted By: </strong>
            {artist.submittedBy}
          </Card.Text>
          <Container className="d-flex gap-2">
            <Button className="py-3" onClick={() => handleUpdate(artist)}>
              Update Artist
            </Button>
            <Button variant="danger" onClick={() => handleDelete(artist)}>
              Delete Artist
            </Button>
          </Container>
        </Card.Body>
      </Card>
    </Col>
  );

  return (
    <Container className="d-flex flex-column" style={{ minHeight: "100vh" }}>
      <h1>Artists Collection</h1>

      <Search
        onTagClick={handleTagClick}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <Tabs
        activeKey={activeTab}
        onSelect={(k) => setActiveTab(k)}
        className="mb-4 mt-3"
      >
        <Tab eventKey="admin" title="Admin Favorites">
          <h2>Admin's Favorite Artists</h2>
          <Row className="g-4">
            {filteredAdminArtists.length > 0 ? (
              filteredAdminArtists.map((artist) => (
                <ArtistCard key={artist.id} artist={artist} />
              ))
            ) : (
              <Col>No admin-submitted artists match your criteria.</Col>
            )}
          </Row>
        </Tab>

        <Tab eventKey="user" title="Community Submissions">
          <h2>User Submitted Artists</h2>
          <Row className="g-4">
            {filteredUserArtists.length > 0 ? (
              filteredUserArtists.map((artist) => (
                <ArtistCard key={artist.id} artist={artist} />
              ))
            ) : (
              <Col>No user-submitted artists match your criteria. Add your favorites to the collection!</Col>
            )}
          </Row>
        </Tab>
      </Tabs>

      {/* Move logout button to the bottom */}
      <Button
        variant="secondary"
        onClick={handleLogout}
        className="mt-auto mb-4"
      >
        Logout
      </Button>
    </Container>
  );
};

export default Artists;
