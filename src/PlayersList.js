import React from 'react';
import Player from './Player';
import players from './players';
import { Container, Row, Col } from 'react-bootstrap';

const PlayersList = () => {
  return (
    <Container>
      <h1 style={{ textAlign: 'center', margin: '20px 0' }}>FIFA Player Cards</h1>
      <Row>
        {players.map((player, index) => (
          <Col key={index}>
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default PlayersList;
