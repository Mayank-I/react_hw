import React from 'react'
import Welcome from './components/Welcome'
import UserCard from './components/UserCard'
import 'bootstrap/dist/css/bootstrap.min.css'
import LoginStatus from './components/LoginStatus'
import { BrowserRouter,Route,Routes } from "react-router-dom";
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Register from './components/Register'
import Navbar from './components/Navbar'
import ToDoList from './components/ToDoList'
import ProfileEditor from './components/ProfileEditor'
import Form1 from './components/Form1'

const App = () => {

  return (
    <div>
      <Welcome/>
      <UserCard name='Ajay' email='ajay@gmail.com'/>
      <UserCard name='Mayank' email='mayank@gmail.com'/>
      <LoginStatus isLoggedIn={true}/>
      <BrowserRouter>
        <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      </BrowserRouter>

      <ToDoList/>
      <ProfileEditor/>
      <Form1/>
    </div>
  )
}

export default App