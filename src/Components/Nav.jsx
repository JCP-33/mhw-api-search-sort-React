import React from "react";
import MHWorldLogo from '../assets/MHWorld-Logo.png'

export default function nav() {
  return (
    
      <nav>
        <div className="nav__logo--wrapper">
          <img src={MHWorldLogo} alt="" className="nav__logo--img" />
          <div className="nav__logo--title">MHW Search & Sort</div>
        </div>
        <div className="nav__links">
          <a href="#" className="nav__link">Home</a>
          <a href="#" className="nav__link">Search</a>
          <a href="#" className="nav__link">Contact</a>
        </div>
      </nav>
  );
}
