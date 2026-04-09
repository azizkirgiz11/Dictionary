import React from 'react'
import Home from './components/Home';
import { Route, Routes } from 'react-router-dom'
import About from "./pages/About";
import Recent from "./pages/Recent";
import Login from "./pages/Login";
import CreateAccount from "./pages/CreateAccount";
import Favorite from "./pages/Favorite";
import Contact from './pages/Contact';
import Group from './pages/Group';
import Header from './components/Header';
import Footer from './components/Footer';


const App = () => {
  
  return (
    <div>
      <Header/>
      
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/About" element={<About/>} />
        <Route path="/Contact" element={<Contact/>} />
        <Route path="/Favorite" element={<Favorite/>} />
        <Route path="/Recent" element={<Recent/>} />
        <Route path="/Login" element={<Login/>} />
        <Route path="/CreateAccount" element={<CreateAccount/>} />
        <Route path="/Group" element={<Group/>} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App