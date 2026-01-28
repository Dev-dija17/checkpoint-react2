import React from 'react';
import { Card } from 'react-bootstrap';

const Player = ({
  name = "Unknown Player",
  team = "Unknown Team",
  nationality = "Unknown Nationality",
  jerseyNumber = 0,
  age = "N/A",
  image = "https://via.placeholder.com/150"
}) => {
  return (
    <Card style={{ width: '18rem', margin: '10px', textAlign: 'center', boxShadow: '2px 2px 10px rgba(0,0,0,0.2)' }}>
      <Card.Img variant="top" src={image} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey Number:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Player;
