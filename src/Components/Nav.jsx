import React from "react";
import { Nav, Navbar, Container } from "react-bootstrap";

const Navigation = () => {
    return(
        <Navbar bg="dark" variant="dark"  expand="lg" collapseOnSelect>
            <Container>
                <Navbar.Brand>React-Bootstrap</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="#">Link</Nav.Link>
                        <Nav.Link href="#">Inicio</Nav.Link>
                        <Nav.Link href="#">Ajustes</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Navigation;