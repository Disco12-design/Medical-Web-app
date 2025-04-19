import React from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import './SocialityMenu.css';

const SocialityMenu = () => {
  return (
    <div className="special">
      <div className="specialty">
        <h1>Find By Specialty</h1>
        <p>Simply browse through our most expensive list of trusted doctors, schedule your appointment today</p>
      </div>
      <div className="SpecialList">
        <Link to="/doctors" className="Special">
          <img src="Images/general-picture.png" alt="" />
          <p>General Practitioner</p>
        </Link>
        <Link to="/doctors" className="Special">
          <img src="Images/dermatologist.png" alt="" />
          <p>Dermatologist</p>
        </Link>
        <Link to="/doctors" className="Special">
          <img src="Images/gastroenterologist.png" alt="" />
          <p>Gastroenterologist</p>
        </Link>
        <Link to="/doctors" className="Special">
          <img src="Images/neurologist.png" alt="" />
          <p>Neurologist</p>
        </Link>
        <Link to="/doctors" className="Special">
          <img src="Images/pediatrician.png" alt="" />
          <p>Pediatrician</p>
        </Link>
        <Link to="/doctors" className="Special">
          <img src="Images/pregnant.png" alt="" />
          <p>Gynecologists</p>
        </Link>
      </div>
    </div>
  );
}

export default SocialityMenu;