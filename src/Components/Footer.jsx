import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
    return(
        <footer className="bg-dark text-white py-4 mt-5">
            <Container>
                <Row>
                    <Col md={6}>
                        <h5>Mi sitio</h5>
                        <p>© 2025 Todos los derechos reservados</p>
                    </Col>
                    <Col md={6} className="text-md-end">
                        <p>Redes Sociales</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}

export default Footer;