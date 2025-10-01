import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import axios from "axios";
import Form from 'react-bootstrap/Form';
import { useState,useEffect } from 'react';
function Covid() {
    const[ttl,SetTtl]=useState(0)
    const[india,SetIndia]=useState(0)
    const[det,SetDet]=useState(0)
    const[des,SetDes]=useState(0)
    const[data,setData]=useState([])
    const [searchTerm, setSearchTerm] = useState(""); // ✅ Search state

//onload function
     useEffect(() => {
        getdata();
      }, []);
    

 //function code will be here
   function getdata(){
     axios.get("https://api.rootnet.in/covid19-in/stats/latest")
     .then(res=>{
        console.log(res.data)
        SetTtl(res.data.data.summary.total)
        SetIndia(res.data.data.summary.confirmedCasesIndian)
        SetDet(res.data.data.summary.discharged)
        SetDes(res.data.data.summary.deaths)
      
     
        setData(res.data.data.regional)
        console.log(res.data.data.regional[0].loc)
     })
   }

  return (
    <>
    {/* <input type='button' onClick={getdata} value={"getData"}></input> */}
    <Container>
      
      <Row>
        <Col> 
        <Card style={{ width: '18rem' }}>
       <Card.Body>
        <Card.Title>Total</Card.Title>
        <Button variant="primary"><h1>{ttl}</h1></Button>
       </Card.Body></Card>
      </Col>
        <Col> <Card style={{ width: '18rem' }}>
       <Card.Body>
        <Card.Title>Confirmed Cases Indian</Card.Title>
        <Button variant="danger"><h1>{india}</h1></Button>
       </Card.Body></Card></Col>
        <Col> <Card style={{ width: '18rem' }}>
       <Card.Body>
        <Card.Title>Discharged</Card.Title>
        <Button variant="success"><h1>{des}</h1></Button>
       </Card.Body></Card></Col>
        <Col> <Card style={{ width: '18rem' }}>
       <Card.Body>
        <Card.Title>Deaths</Card.Title>
        <Button variant="warning"><h1>{det}</h1></Button>
       </Card.Body></Card></Col>
      </Row>
    </Container>
 {/* Search Field */}
          <Form.Control
            type="text"
            placeholder="Search by loc..."
            className="mb-3"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
      <table className="table table-dark table-striped">
                <thead>
                  <tr>
                    <th>Loc</th>
                    <th>ConfirmedCasesIndian</th>
                    <th>Discharged</th>
                    <th>Deaths</th>
                    
                  </tr>
                </thead>
                 <tbody>
  {data.filter((item) =>
                  item.loc.toLowerCase().includes(searchTerm.toLowerCase())
                 
                )
  .map((item)=>{
      return(<tr>

        <td>{item.loc}</td>
        <td>{item.confirmedCasesIndian}</td>
        <td>{item.discharged}</td>
        <td>{item.deaths}</td>
    
      </tr>)
    })}
   
  </tbody>
               
              </table>



    </>
  );
}

export default Covid;