import React, { useContext } from 'react';
import { AdminContext } from '../Context/AdminContext';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
    const { aToken } = useContext(AdminContext);
    
    return (
        <div className="sidebar">
            {
                aToken && <ul>
                    <li>
                        <NavLink 
                            to="/admin-dashboard" 
                            className={({ isActive }) => (isActive ? 'active' : '')}
                        >
                            <div className="nav-item">
                                <img src="Images/house.png" alt="" />
                                <p>Dashboard</p>
                            </div>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink 
                            to="/all-appointments" 
                            className={({ isActive }) => (isActive ? 'active' : '')}
                        >
                            <div className="nav-item">
                                <img src="Images/calendar.png" alt="" />
                                <p>Appointment</p>
                            </div>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink 
                            to="/add-doctor" 
                            className={({ isActive }) => (isActive ? 'active' : '')}
                        >
                            <div className="nav-item">
                                <img src="Images/add.png" alt="" />
                                <p>Add-Doctor</p>
                            </div>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink 
                            to="/doctor-list" 
                            className={({ isActive }) => (isActive ? 'active' : '')}
                        >
                            <div className="nav-item">
                                <img src="Images/people.png" alt="" />
                                <p>Doctor-List</p>
                            </div>
                        </NavLink>
                    </li>
                </ul>
            }
        </div>
    );
}

export default Sidebar;