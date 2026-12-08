import React from 'react';
import './home.css';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import camping from '../assets/camping.png';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect} from 'react';
import Menu from './menu';


function Home() {
  useEffect(()=>{
    document.title="أنشطتي |الرئيسية"
  },[]);

  const[name,setName]=useState("");
  const navigate = useNavigate();
  const handleSubmit=()=>{
    navigate('/activities',{state:{username:name}});
  }
  return (
    <div className='home-page' dir="rtl">
      <main className="w-100 d-flex justify-content-center" >
        <Menu/>
        <Card className='main-card'>
           <Row className="g-0 h-100">
            <Col xs={5} className="image-section">
            <img src={camping} alt="Camping" style={{width:"120px", height:"120px"}} className='img-fluid animate__animated animate__zoomIn'/>
            <h5 className='mt-3 animate__animated animate__zoomIn'>وقتي الممتع</h5>
            <p style={{textAlign:"center"}} className='animate__animated animate__zoomIn'>منصة تساعدك على اختيار أنشطة<br></br> تقضيها خلال وقت فراغك</p>
          </Col>

            <Col xs={7} className="form-section">
               <Card.Body>              
                 <Form>
      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1" style={{alignItems:"center",display:"flex",flexDirection:"column"}}>
        <Form.Label className='animate__animated animate__slideInUp' style={{color:"white",fontSize:"clamp(22px,5vw,40px)",position:"relative",top:"-30px",width:"100%",textAlign:"center"}}>ادخل اسمك</Form.Label>
        <Form.Control type="email" 
        className='animate__animated animate__slideInUp'
        placeholder="ادخل اسمك"  value={name} 
        onChange={(e)=>setName(e.target.value)}  
        style={{fontSize:"clamp(16px,3vw,20px)",position:"relative",top:"-20px",width:'100%'}} />
      </Form.Group>
      <Button size="lg" 
      type='submit'
      className='animate__animated animate__slideInUp'
      onClick={handleSubmit}
      active 
      style={{backgroundColor:"#F2DACE",color:"black",fontSize:"20px",border:"none",borderRadius:"60px",width:"100%",position:"relative",fontWeight:"bold",maxWidth:"200px"}}>
        إرسال
      </Button>
    </Form>
            </Card.Body>
            </Col>

           </Row>
         
        </Card>
        </main>
        
    </div>
  )
}

export default Home
