import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const Player = props => {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src= {props.img} />
      <Card.Body>
        <Card.Title>{props.name}</Card.Title>
        <Card.Text>
         Nationalite: {props.nationalite} <br />: 
            equipe: {props.equipe} <br />
            Age: {props.age}
    
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
  );
}

export default Player;