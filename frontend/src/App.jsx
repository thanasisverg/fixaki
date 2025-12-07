import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Technicians from './pages/Technicians';
import TechnicianProfile from './pages/TechnicianProfile';
import Booking from './pages/Booking';
import Dashboard from './pages/Dashboard';
export default function App(){
  return (<Router>
    <nav style={{padding:12, background:'#0077ff'}}><Link to='/' style={{color:'#fff', marginRight:8}}>Home</Link><Link to='/technicians' style={{color:'#fff', marginRight:8}}>Technicians</Link><Link to='/login' style={{color:'#fff'}}>Login</Link></nav>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/register' element={<Register/>} />
      <Route path='/technicians' element={<Technicians/>} />
      <Route path='/technician/:id' element={<TechnicianProfile/>} />
      <Route path='/booking/:techId' element={<Booking/>} />
      <Route path='/dashboard' element={<Dashboard/>} />
    </Routes>
  </Router>);
}