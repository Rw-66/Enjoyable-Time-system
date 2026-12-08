import './App.css';
import { Routes, Route } from 'react-router-dom';
import Home from './Components/home';
import Activity from './Components/activity';
import Result from './Components/result';
import Menu from './Components/menu';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/activities" element={<Activity />} />
      <Route path="/results" element={<Result/>} />
      <Route path="/menu" element={<Menu/>} />
      
    </Routes>
  );
}

export default App;
