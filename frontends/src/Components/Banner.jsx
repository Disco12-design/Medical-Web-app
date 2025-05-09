import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();

  const handleBookTodayClick = () => {
    navigate("/doctors");
  };

  return (
    <div className="section">
      <div className="container">
        <div className="content-section">
          <div className="title">
            <h1>Book Today</h1>
          </div>
          <div className="content">
            <h2>To our most trusted doctors</h2>
            <p>
              Expert Care – Highly qualified and experienced professionals,
              dedicated to providing top-notch medical attention.
            </p>
            <div className="button">
            <button onClick={handleBookTodayClick}>Book Today</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
