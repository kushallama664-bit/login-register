import './App.css';
import "bootstrap/dist/css/bootstrap.min.css";
import Signup from './Signup';
import Login from './Login';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './Home';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/register" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path = "/home" element = {<Home />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;