import "./Form.css"
import React from 'react'
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';


function MyForm() {
  return (
    <div className=" d-flex justify-content-center align-items-center">
 <div><h1 style={{fontSize:"40px", fontWeight:"bold", fontFamily:"sans-serif", color:"darkblue", textAlign:"center"}}>form</h1> 
    <Form className="container">
       <Row className="mb-3 mt-4 ">
        <Form.Group as={Col} controlId="formGridEmail">
          <Form.Label style={{color:"darkblue" , fontWeight:"bold" ,fontSize:"20px", fontFamily:"sans-serif"}}>Name</Form.Label>
          <Form.Control type="name" placeholder="" />
        </Form.Group>

        <Form.Group as={Col} controlId="formGridPassword">
          <Form.Label style={{color:"darkblue" , fontWeight:"bold" ,fontSize:"20px", fontFamily:"sans-serif"}}>Phone no</Form.Label>
          <Form.Control type="city" placeholder="" />
        </Form.Group>
      </Row>

      <Row className="mb-3 mt-4 ">
        <Form.Group as={Col} controlId="formGridEmail">
          <Form.Label style={{color:"darkblue" , fontWeight:"bold" ,fontSize:"20px", fontFamily:"sans-serif"}}>Email</Form.Label>
          <Form.Control type="email" placeholder="" />
        </Form.Group>

        <Form.Group as={Col} controlId="formGridPassword">
          <Form.Label style={{color:"darkblue" , fontWeight:"bold" ,fontSize:"20px", fontFamily:"sans-serif"}}>Password</Form.Label>
          <Form.Control type="password" placeholder="" />
        </Form.Group>
      </Row>

      <Form.Group className="mb-3 mt-4 " controlId="formGridAddress1">
        <Form.Label style={{color:"darkblue" , fontWeight:"bold" ,fontSize:"20px", fontFamily:"sans-serif"}}>Address</Form.Label>
        <Form.Control placeholder="" />
      </Form.Group>

    

      <Row className="mb-3 mt-4 ">
        <Form.Group as={Col} controlId="formGridCity">
          <Form.Label style={{color:"darkblue" , fontWeight:"bold" ,fontSize:"20px", fontFamily:"sans-serif"}}>City</Form.Label>
          <Form.Control />
        </Form.Group>

        <Form.Group as={Col} controlId="formGridState">
          <Form.Label style={{color:"darkblue" , fontWeight:"bold" ,fontSize:"20px", fontFamily:"sans-serif"}}>State</Form.Label>
          <Form.Select defaultValue="Choose...">
            <option>Choose...</option>
            <option>Sindh</option>
            <option>Punjab</option>
             <option>Balochistan</option>
          </Form.Select>
        </Form.Group>

        <Form.Group as={Col} controlId="formGridZip">
          <Form.Label style={{color:"darkblue" , fontWeight:"bold" ,fontSize:"20px", fontFamily:"sans-serif"}}>Zip</Form.Label>
          <Form.Control />
        </Form.Group>
      </Row>

      <Form.Group className="mb-3" id="formGridCheckbox">
        <Form.Check type="checkbox" label="Check me out" />
      </Form.Group>

      <Button variant="primary" type="submit">
        Submit
      </Button>
    </Form></div></div>
  );
}

export default MyForm;
  