import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Banner.css';

const Banner = () => {

  const navigate = useNavigate();

  const handleCreateAccount = () => {
    navigate('/login');
  };

  return (
    <div className="Banner">
      <div className="left">
        <h1>Book Appointment</h1>
        <p>With 90+ Trusted Doctors</p>
        <div className="button">
          <button onClick={handleCreateAccount}>Create Account</button>
        </div>
      </div>
      <div className="right">
        <img src="Images/medical-team.png" alt="Medical Team" />
      </div>
    </div>
  );
}

export default Banner;