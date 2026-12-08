import React from 'react';
import { Link,useLocation, useNavigate } from 'react-router-dom';
import{useState} from 'react';
import{FiHome,FiVolume2,FiVolumeX,FiRefreshCw} from 'react-icons/fi';
import './menu.css';

function Menu() {
    const [fontSize, setFontSize] = useState(16);
    const[speaking, setSpeaking] = useState(false);
    const location=useLocation();
    const relod = location.pathname==="/results";
    const navigate=useNavigate();
    const username=location.state?.username;
    const increaseSize = () => {
        if (fontSize < 24) {
            const newSize = fontSize + 2;
            setFontSize(newSize);
            document.documentElement.style.fontSize = `${newSize}px`;
        }
    };

    const decreaseSize = () => {
        if (fontSize > 12) {
            const newSize = fontSize - 2;
            setFontSize(newSize);
            document.documentElement.style.fontSize = `${newSize}px`;
        }
    };

    const readContent = () => {
        if (speaking) {
            window.speechSynthesis.cancel();
            setSpeaking(false);
            return;
        }
        const content= document.body;

        if(!content) return;
        const speech = new SpeechSynthesisUtterance(content.innerText);
        speech.lang = "ar-SA";

        speech.onend=()=>setSpeaking(false);

        setSpeaking(true);
        window.speechSynthesis.speak(speech);
    };

  return (
    <div className='menu1'>
        <Link to="/" className='items'  aria-label='الصفحة الرئيسية'>
        <FiHome/>
        <span>الصفحة الرئيسية</span>
        </Link>   
        <button
        className='items'
        onClick={readContent} 
        aria-label={speaking?"قراءة المحتوى":"إيقاف القراءة"}
        >
            {speaking?<FiVolumeX/>:<FiVolume2/>}
            <span>{speaking?"استمع":"إيقاف"}</span>
        </button>

        <button className='items' onClick={increaseSize}>
            <strong>A+</strong>
            <span> تكبير الخط</span>
        </button>

         <button className='items' onClick={decreaseSize}>
            <strong>A-</strong>
            <span> تصغير الخط</span>
        </button>
        {
            relod &&(
                <button
                className='items'
                onClick={()=>navigate("/activities",{
                      state:{username}

                }      
                )}>
                    <FiRefreshCw/>
                    <span>إعادة اختيار نشاط</span>

                </button>
            )
        }
    </div>
  )
}

export default Menu
