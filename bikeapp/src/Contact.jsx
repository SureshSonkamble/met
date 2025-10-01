import { useState } from 'react';
export default function Contact() {
 const [nm,setName]=useState("")
   function getnm(e){
    setName(e.target.value)
   }
   function get(){
    alert("Welcome:"+nm)
   }
  return (
    <div>
      <center>
      <h1>
       React  Input Function
       Name<input type='text' onChange={getnm}></input><br></br>
       <input type='button' onClick={get} value={"getName"} ></input>
      </h1>
      <h1>{nm}</h1>
      </center>
    </div>
  );
}
