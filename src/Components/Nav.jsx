import React from "react";
import MHWorldLogo from '../assets/MHWorld-Logo.png'
import { Link } from "react-router-dom";

export default function nav() {
  return (
    
      <nav>
        <div className="nav__logo--wrapper">
          <img src={MHWorldLogo} alt="" className="nav__logo--img" />
          <div className="nav__logo--title">MHW Search & Sort</div>
        </div>
        <div className="nav__links">
          <Link to={"/"} className="nav__link">Home</Link>
          <a href="#" className="nav__link">Search</a>
          <a href="#" className="nav__link">Contact</a>
        </div>
      </nav>
  );
}
