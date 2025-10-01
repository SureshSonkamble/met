
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

import axios from "axios";
import Form from 'react-bootstrap/Form';
import { useState,useEffect } from 'react';
function Covid() {
     const [nm, setName] = useState("");
     const [mb, setMob] = useState(0);
     const [vnum, setVnum] = useState("");
    const [cls, setCls] = useState("");
     const [dept, setDept] = useState("");
     const [gen, setGender] = useState("");

   
  const getNm = (e) => { setName(e.target.value) }
  const getMob = (e) => { setMob(e.target.value) }
   const getClass = (e) => { setCls(e.target.value) }
  const getVNum = (e) => { setVnum(e.target.value) }
  const getDept = (e) => { setDept(e.target.value) }
  const getGender = (e) => { setGender(e.target.value) }


  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
    const[data,setData]=useState([])
    const [searchTerm, setSearchTerm] = useState(""); // ✅ Search 

    
   
     const del = (uid) => {
      
       axios.delete('http://127.0.0.1:3000/delbike', {
         data: { id: uid }
       }).then(res => {
         if (res.data.status=="200") {
           alert("Delete Success");
            getdata()
           setShow(false);
         } else {
             getdata()
           alert("Deleted");
         }
       });
     }


    function addbike(){
    
      console.log(nm+" "+mb+" "+vnum+" "+cls+" "+dept+" "+gen)
       const dt = {
    "name": nm,
    "mob": mb,
    "vnum": vnum,
    "clas": cls,
    "dept": dept,
    "gender": gen
  };
        
          axios.post('http://127.0.0.1:3000/addbike', dt)
            .then(res => {
              if (res.data.status==200) {
                setShow(false);
                alert("Insert Success");

                getdata()
                
              //  clearInput();
              } else {
                getdata()
                alert("Insert Fail");
              }
            });

      
    }

//onload function
     useEffect(() => {
        getdata();
      }, []);
    

 //function code will be here
   function getdata(){
     axios.get("http://localhost:3000/bike")
     .then(res=>{
        console.log(res.data)
        setData(res.data)
        console.log(res.data)
     })
   }

  return (
    <>
    {/* <input type='button' onClick={getdata} value={"getData"}></input> */}
   <Button variant="primary" onClick={handleShow}>
        Launch demo modal
      </Button>

      <Modal show={show} onHide={handleClose} animation={false}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>
         <Form.Label >Name</Form.Label>
      <Form.Control onChange={getNm}
        type="text"
      />
       <Form.Label >Mob</Form.Label>
      <Form.Control onChange={getMob}
        type="number"
      />
       <Form.Label >vnumber</Form.Label>
      <Form.Control onChange={getVNum}
        type="text"
      />
       <Form.Label>Class</Form.Label>
      <Form.Control  onChange={getClass}
        type="text"
      />
       <Form.Label >Department</Form.Label>
      <Form.Control onChange={getDept}
        type="text"
      />
       <Form.Label >Gender</Form.Label>
      <Form.Control onChange={getGender}
        type="text"
      />
          </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={addbike}>
            Save Bike Details
          </Button>
        </Modal.Footer>
      </Modal>

 {/* Search Field */}
 <h1>Serach Bike By Number</h1>
          <Form.Control
            type="text"
            placeholder="Search by vnum..."
            className="mb-3"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
      <table className="table table-dark table-striped">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Mob</th>
                    <th>Vnumber</th>
                    <th>Dept</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                 <tbody>
  {data.filter((item) =>
                  item.vnum.toLowerCase().includes(searchTerm.toLowerCase())
                 
                )
  .map((item)=>{
      return(<tr>

        <td>{item.name}</td>
        <td>{item.mob}</td>
        <td>{item.vnum}</td>
        <td>{item.dept}</td>
     <td><Button variant="danger" onClick={() => del(item.id)}>Delete</Button></td>
      </tr>)
    })}
   
  </tbody>
               
              </table>



    </>
  );
}

export default Covid;