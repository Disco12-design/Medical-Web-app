import React, { useContext } from "react";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import Login from "./Pages/Login";
import { AdminContext } from "./Context/AdminContext";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./Pages/Admin/Dashboard";
import AddDoctor from "./Pages/Admin/AddDoctor";
import AllAppointments from "./Pages/Admin/AllAppointments";
import DoctorList from "./Pages/Admin/DoctorList";
import './App.css'; // Import your CSS file

const App = () => {
  const { aToken } = useContext(AdminContext);
  console.log(aToken);

  return aToken ? (
    <div>
      <div className="fixed-navbar">
        <Navbar />
      </div>
      <div className="fixed-sidebar">
        <Sidebar />
      </div>
      <div className="main-content">
        <ToastContainer />
        <Routes>
          <Route path='/admin-dashboard' element={<Dashboard />} />
          <Route path='/add-doctor' element={<AddDoctor />} />
          <Route path='/all-appointments' element={<AllAppointments />} />
          <Route path='/doctor-list' element={<DoctorList />} />
        </Routes>
      </div>
    </div>
  ) : (
    <div>
      <Login />
      <ToastContainer />
    </div>
  );
};

export default App;