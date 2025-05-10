import React, { useContext, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Navbar.css';
import { AppContext } from '../Context/AppContent';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Skeleton from '@mui/material/Skeleton';

const Navbar = () => {
    const navigate = useNavigate();
    const [showMenu, setShowMenu] = useState(false);
    const [showList, setShowList] = useState(false);
    const { token, setToken, userData, loading } = useContext(AppContext); // Assuming you add loading to your context

    const logout = () => {
        setToken(false);
        localStorage.removeItem("token");
        toast.success("Logged out successfully!");
    };

    const handleLogout = () => {
        toast.warning(
            <div>
                <p>Are you sure you want to log out?</p>
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
                    <button 
                        onClick={() => {
                            logout();
                            toast.dismiss();
                        }}
                        style={{
                            marginRight: '10px',
                            padding: '5px 10px',
                            background: '#ff4444',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        Yes, Logout
                    </button>
                    <button 
                        onClick={() => toast.dismiss()}
                        style={{
                            padding: '5px 10px',
                            background: '#ccc',
                            color: 'black',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        Cancel
                    </button>
                </div>
            </div>,
            {
                autoClose: false,
                closeButton: false,
                position: "top-center",
                closeOnClick: false
            }
        );
    };

    const toggleMenu = () => {
        setShowMenu(!showMenu);
    };
    
    const toggleList = () => {
        setShowList(!showList);
    };

    const navLinks = [
        { label: 'Home', url: '/' },
        { label: 'All Doctors', url: '/doctors' },
        { label: 'About', url: '/about' },
        { label: 'Contact', url: '/contact' },
    ];

    return (
        <nav className="navbar">
            <img 
                onClick={() => navigate('/')} 
                src="Images/MedicalLogo-removebg-preview.png" 
                alt="Logo" 
                className="navbar-logo" 
                role="button" 
                aria-label="Go to Home"
            />
            <ul className={`navbar-links ${showMenu ? 'show-menu' : ''}`}>
                {navLinks.map(link => (
                    <div onClick={toggleMenu} key={link.label}>
                        <NavLink to={link.url} className="navbar-link" aria-label={link.label}>
                            <li>{link.label}</li>
                        </NavLink>
                    </div>
                ))}
            </ul>
            <div className="navbar-button">
                {loading ? (
                    // Show skeleton while loading
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Skeleton variant="circular" width={40} height={40} />
                    </Box>
                ) : token ? (
                    <div className="user-profile" onClick={toggleList} aria-label="User Profile">
                        <img 
                            src={userData?.image || "Images/default.png"} 
                            alt="Profile" 
                            className="profile-picture" 
                            onError={(e) => e.target.src = "Images/default.png"}
                        />
                    </div>
                ) : (
                    <button 
                        className="create-account-button" 
                        onClick={() => navigate('/login')}
                        aria-label="Create Account"
                    >
                        Create Account
                    </button>
                )}
                <div className={`profiles ${showList ? 'show' : ''}`}>
                    <p onClick={() => { navigate('my-profile'); setShowList(false); }} aria-label="My Profile">
                        My Profile
                    </p>
                    <p onClick={() => { navigate('appointments'); setShowList(false); }} aria-label="Appointments">
                        Appointments
                    </p>
                    <p onClick={handleLogout} aria-label="Logout" style={{ color: '#e74c3c' }}>
                        Logout
                    </p> 
                </div>
                <div className="menu">
                    <div className="menu-list">
                        <img 
                            onClick={toggleMenu} 
                            src="Images/menu.png" 
                            alt="Menu" 
                            aria-label="Toggle Menu" 
                        />
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;