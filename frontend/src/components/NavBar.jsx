import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const NavBar = ({ setStep }) => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-3">
      <Container>
        <Navbar.Brand href="" onClick={() => setStep("artists")}>NoteWorthy</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="" onClick={() => setStep("artists")}>Artists</Nav.Link>
            <Nav.Link href="" onClick={() => setStep("add")}>Add Artist</Nav.Link>
            <Nav.Link href="" onClick={() => setStep("about")}>About Us</Nav.Link>
            <Nav.Link href="" onClick={() => setStep("login")}>Login</Nav.Link>
            <Nav.Link href="" onClick={() => setStep("admin")}>Admin</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;