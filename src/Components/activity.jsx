import React from 'react';
import './activity.css';
import activities from './activities';
import { useLocation , useNavigate } from 'react-router-dom';
import { useState,useEffect } from 'react';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import FormLabel from 'react-bootstrap/esm/FormLabel';
import Button from 'react-bootstrap/Button';
import Menu from './menu';
function Activity() {
  useEffect(()=>{
    document.title="أنشطتي |أسئلة تحديد نشاط"
  },[]);
    const location = useLocation();
    const username= location.state?.username;
    const navigate = useNavigate();
    const [time, setTime] = useState('');
    const[type, setType] = useState('');
    const [feel, setFeel] = useState('');
    const[place, setPlace] = useState('');
    const handleSubmit = (e) => {
      e.preventDefault();
      const results = activities.filter((activity) => {
        return (
          activity.time === time &&
          activity.type === type &&
          activity.feel.includes(feel) &&
          (activity.place === place || place === "لا فرق لدي")

        );
      });
      navigate('/results', { state: { results,username } });    
    };

  return (
    <div className='home-page' dir="rtl">
       <Menu/>
      <h2 className='h4 title1'>مرحبا بك {username}</h2>
      <main className="w-100">
      <div dir="rtl" className='d-flex justify-content-center' >
          <Card className="main-card1">
      <Card.Body>
        <h3 className='h5'>استكشف النشاط أو الأنشطة المناسبة لك من خلال هذه الأسئلة</h3>
        <Form>
          <FormLabel className="question-label">1.كم من الوقت لديك؟</FormLabel>
          <Form.Check reverse
          type="radio"
          id="10 minutes"
          label="10 دقائق"
          name="time"
          required
          value="10 دقائق"
          onChange={(e) => setTime(e.target.value)}
          className="radio-option"
          
          />
          <Form.Check reverse 
          type="radio"
          id="15 minutes"
          label="15دقيقة"
          name="time"
          value="15دقيقة"
          onChange={(e) => setTime(e.target.value)}
          className="radio-option"
           
          />
          <Form.Check reverse
          type="radio"
          id="30 minutes"
          label="30 دقيقة"
          name="time"
          value="30 دقيقة"
          onChange={(e) => setTime(e.target.value)}
          className="radio-option"
          />
           <FormLabel className="question-label">2.ما نوع الأنشطة التي تفضلها؟</FormLabel>
          <Form.Check reverse
          type="radio"
          id="creative"
          label="أنشطة إبداعية"
          name="type"
          required
          value="أنشطة إبداعية"
          onChange={(e) => setType(e.target.value)}
          className="radio-option"
          />
          <Form.Check reverse
          type="radio"
          id="educational"
          label="أنشطة تعليمية"
          name="type"
          value="أنشطة تعليمية"
          onChange={(e) => setType(e.target.value)}
          className="radio-option"
          />
          <Form.Check reverse
          type="radio"
          id="physical"
          label="أنشطة حركية"
          name="type"
          value="أنشطة حركية"
          onChange={(e) => setType(e.target.value)}
          className="radio-option"
          />
           <Form.Check reverse
          type="radio"
          id="entertainment"
          label="أنشطة ترفيهية"
          name="type"
          value="أنشطة ترفيهية"
          onChange={(e) => setType(e.target.value)}
          className="radio-option"
          />
           <Form.Check reverse
          type="radio"
          id="relaxation"
          label="أنشطة للإسترخاء"
          name="type"
          value="أنشطة للإسترخاء"
          onChange={(e) => setType(e.target.value)}
          className="radio-option"
          />

           <FormLabel className="question-label">3.كيف تشعر حاليا؟</FormLabel>
          <Form.Check reverse
          type="radio"
          id="energized"
          label="نشيط"
          name="feel"
          required
          value="نشيط"
          onChange={(e) => setFeel(e.target.value)}
          className="radio-option"
          />
          <Form.Check reverse
          type="radio"
          id="calm"
          label="هادئ"
          name="feel"
          value="هادئ"
          onChange={(e) => setFeel(e.target.value)}
          className="radio-option"
          />
          <Form.Check reverse
          type="radio"
          id="bored"
          label="ملل"
          name="feel"
          value="ملل"
          onChange={(e) => setFeel(e.target.value)}
          className="radio-option"
          />
           <Form.Check reverse
          type="radio"
          id="tired"
          label="متعب"
          name="feel"
          value="متعب"
          onChange={(e) => setFeel(e.target.value)}
          className="radio-option"
          />
           <Form.Check reverse
          type="radio"
          id="new_experience"
          label="أرغب في تجربة شيء جديد "
          name="feel"
          value="أرغب في تجربة شيء جديد"
          onChange={(e) => setFeel(e.target.value)}
          className="radio-option"
          />

           <FormLabel className="question-label">4.أين تفضل ممارسة النشاط؟</FormLabel>
          <Form.Check reverse
          type="radio"
          id="indoor"
          label="داخل المنزل"
          name="place"
          required
          value="داخل المنزل"
          onChange={(e) => setPlace(e.target.value)}
          className="radio-option"
          />
          <Form.Check reverse
          type="radio"
          id="outdoor"
          label="خارج المنزل"
          name="place"
          value="خارج المنزل"
          onChange={(e) => setPlace(e.target.value)}
          className="radio-option"
          />
          <Form.Check reverse
          type="radio"
          id="anywhere"
          label="لا فرق لدي"
          name="place"
          value="لا فرق لدي"
          onChange={(e) => setPlace(e.target.value)}
          className="radio-option"
          />
          <div className="d-flex justify-content-start mt-4">
           <Button  type="submit" onClick={handleSubmit} style={{backgroundColor:"#F2DACE",color:"black",borderColor:"#F2DACE"}}>
            إرسال
          </Button>
          </div>
          </Form>

      </Card.Body>
    </Card>
    
      </div>
      </main>
    </div>
  )
}

export default Activity
