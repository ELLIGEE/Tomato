import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";

function Footer() {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="" />
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum."
          </p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>
        </div>

        <div className="footer-content-center">
            <h2>Empresa</h2>
            <ul>
                <li>Home</li>
                <li>Sobre nós</li>
                <li>Entrega</li>
                <li>Politica de privacidade</li>
            </ul>
        </div>

        <div className="footer-content-right">
            <h2>Entre em contato</h2>
            <ul>
                <li>+55 11 99000-000</li>
                <li>contato@tomato.com</li>
            </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">© 2025 Tomato</p>
    </div>
  );
}

export default Footer;
