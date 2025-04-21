import React, { useContext } from 'react';
import { AdminContext } from '../Context/AdminContext';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import './Navbar.css';

const Navbar = () => {
  const { aToken, setAToken } = useContext(AdminContext);
  const navigate = useNavigate(); // Call useNavigate as a function

  const logout = () => {
    if (aToken) {
      setAToken('');
      localStorage.removeItem('aToken');
      navigate('/admin-dashboard'); // Navigate to the home page after logout
    }
  };

  return (
    <div className="Navbar">
      <div className="NavbarAdmin">
        <img src="Images/Black_and_White_Minimalist_Professional_Initial_Logo-removebg-preview.png" alt="" />
        {/* Removed the text rendering */}
      </div>
      <div className="Navbar-button">
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
};

export default Navbar;