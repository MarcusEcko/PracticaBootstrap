import React from "react";
import { Button, Card, Row, Col } from "react-bootstrap";

const Cards = () => {
    return(
        <Row align="center" lg={4} xs={1} md={2} className="g-2 mt-1">
            {Array.from({ length: 4 }).map((_, idx) => (
                <Col key={idx}>
                    <Card style={{ width: '22rem' }}>
                        <Card.Img variant="top" src="https://picsum.photos/200?random" />
                        <Card.Body>
                            <Card.Title>Card Title</Card.Title>
                            <Card.Text>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate obcaecati sunt ut facere laborum quibusdam, repellat dolorum consequuntur accusamus veniam.
                            </Card.Text>
                            <Button variant="primary">Go somewhere</Button>
                        </Card.Body>
                    </Card>
                </Col>
            ))}
        </Row>
    )
};

export default Cards;