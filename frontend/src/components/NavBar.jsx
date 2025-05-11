import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const NavBar = ({ setStep }) => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-3">
      <Container>
        <Navbar.Brand onClick={() => setStep("artists")}>
          NoteWorthy
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={() => setStep("artists")}>Artists</Nav.Link>
            <Nav.Link onClick={() => setStep("add")}>Add Artist</Nav.Link>
            <Nav.Link onClick={() => setStep("about")}>About Us</Nav.Link>
            <Nav.Link onClick={() => setStep("login")}>Login</Nav.Link>
            <Nav.Link onClick={() => setStep("signup")}>Sign Up</Nav.Link>
            <Nav.Link onClick={() => setStep("admin")}>Admin</Nav.Link>
            <Nav.Link onClick={() => setStep("logout")}>Logout</Nav.Link>{" "}
            {/* New Logout Link */}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
