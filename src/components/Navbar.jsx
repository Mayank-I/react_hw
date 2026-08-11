import React from 'react'
import { NavLink,Link } from "react-router-dom";
const Navbar = () => {
  return (
   <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        {/* Brand */}
        <Link className="navbar-brand" to="/">
          My React App
        </Link>

        {/* Navbar Links */}
        <div className="navbar-nav">

          <Link className="nav-link" to="/">
            Home
          </Link>

          <Link className="nav-link" to="/about">
            About
          </Link>

          <Link className="nav-link" to="/contact">
            Contact
          </Link>

          <Link className="nav-link" to="/register">
            Register
          </Link>

        </div>

      </div>
    </nav>
  )
}

export default Navbar