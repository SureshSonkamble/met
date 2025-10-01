import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import BasicExample from './BasicExample'

function Homeg() {
  return (
    <Container>
      
      <Row>
        <Col><BasicExample/></Col>
        <Col><BasicExample/></Col>
        <Col><BasicExample/></Col>
      </Row>
    </Container>
  );
}

export default Homeg;