import React from 'react'
import MHWorldLogo from '../assets/MHWorld-Logo.png'

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="row">
          <a href="#">
            <figure className="footer__logo">
              <img
                src={MHWorldLogo}
                className="footer__logo--img"
                alt=""
              />
            </figure>
          </a>
          <div className="footer__links">
            <a href="#" className="footer__link">Home</a>
            <a className="footer__link no-cursor">Search</a>
            <a className="footer__link no-cursor">Contact</a>
          </div>
          <div className="footer__copyright">Copyright &copy; Monster Hunter World: Search and Sort</div>
        </div>
      </div>
    </footer>
  )
}
