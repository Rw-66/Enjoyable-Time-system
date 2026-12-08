import {useLocation} from 'react-router-dom';
import './result.css';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import {useState,useEffect} from 'react';
import Menu from './menu';


function Result() {
    useEffect(()=>{
    document.title="أنشطتي |النتيجة"
  },[]);
  const location = useLocation();
  const results = location.state?.results || [];
  const [details, setDetails] = useState({});


  return (
    <div dir="rtl" className='page d-flex justify-content-center gap-3'>
        <Menu/>
        <h3 className='h4 mb-4'>النشاط أو الأنشطة المطابقة لك</h3>
        <main className="w-100">
            <div dir="rtl" className='d-flex justify-content-center flex-wrap'>
        {results.length > 0 ? (
            results.map((activity) => (
                <Card key={activity.id} className="mb-3 result-card1">
                    <Card.Body>
                        <Card.Title>{activity.name} {activity.image && <img src={activity.image} alt={activity.name} style={{ maxWidth: '100%', height: '100px' }} />} </Card.Title>
                        <Card.Text className="d-flex flex-column" style={{color: 'white'}}>
                            <span>الوقت: {activity.time}</span>
                            <span>النوع: {activity.type}</span>
                            <span>المكان: {activity.place}</span>
                        </Card.Text>
                        <Button 
                        onClick={()=> setDetails((prevDetails) => ({
                            ...prevDetails,
                            [activity.id]: !prevDetails[activity.id]}
                        ))} style={{backgroundColor: '#6A354B', border: 'none'}}>
                            {details[activity.id] ? 'إخفاء التفاصيل' : 'عرض التفاصيل'}
                        </Button>
                        {details[activity.id] && (
                            <div className="d-flex flex-column mt-3" style={{color: 'white'}}>
                                <span>الوصف: {activity.description}</span>
                                <span>الأدوات: {activity.tools.join(', ')}</span>
                                <span>الخطوات:</span>
                                <ol>
                                    {activity.steps.map((step, index) => (
                                        <li key={index}>{step}</li>
                                    ))} 
                                </ol>
                            </div>
                        )}

                    </Card.Body>
                    
                </Card>
            ))
        ) : (
            <Card className="mb-3 result-card2" style={{color: 'white'}}>
                <Card.Body>
                    <Card.Title>لا توجد أنشطة مطابقة</Card.Title>
                </Card.Body>
            </Card>
        )}
        </div>
        </main>
    </div>
  );
}

export default Result
