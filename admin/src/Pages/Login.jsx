import React, { useContext, useState } from 'react';
import './Login.css';
import { AdminContext } from '../Context/AdminContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [state, setState] = useState('Admin');
  const { setAToken, backendUrl } = useContext(AdminContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const navigate = useNavigate();

  const onSubmitHandler = async (event) => {
    event.preventDefault();
  
    try {
      if (state === 'Admin') {
        const response = await axios.post(`${backendUrl}/api/admin/login`, { email, password });
        console.log(response);
        if (response.data.message === "Login successful") {
          setAToken(response.data.token);
          localStorage.setItem('aToken', response.data.token);
          navigate("/admin-dashboard");
        } else {
          console.log("Error message:", response.data.message);
          toast.error(response.data.message);
        }
      } else if (state === 'Doctor') {
        const response = await axios.post(`${backendUrl}/api/doctor/login`, { email, password });
        console.log(response);
        if (response.data.message === "Login successful") {
          setAToken(response.data.token); // Or use a different context for Doctor token
          setAToken(response.data.token); // Or use a different context for Doctor token
          localStorage.setItem('dToken', response.data.token); // Store Doctor token
          navigate("/doctor-dashboard");
        } else {
          console.log("Error message:", response.data.message);
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.error(error);
      if (error.response) {
        // Server responded with a status code outside 2xx
        toast.error(error.response.data.message || "Invalid Credentials.");
      } else if (error.request) {
        // Request was made but no response received
        toast.error("Network Error. Please check your connection.");
      } else {
        // Something else happened
        toast.error("An unexpected error occurred.");
      }
    }
  };

  return (
    <div className="container"> 
      <div className="login">
        <h2>{state} <span>Login</span></h2>
        <form onSubmit={onSubmitHandler}>
          <div>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required 
              placeholder="Email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>
          <div>
            <input 
              type="password" 
              id="password" 
              name="password" 
              required 
              placeholder="Password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>
          <div>
            <input 
              type="name" 
              id="name" 
              name="name" 
              required 
              placeholder="name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
            />
          </div>
          <button type="submit">Login</button>
        
          {
            state === 'Admin'
              ? <p>Switch to Doctor Login <span onClick={() => setState('Doctor')}>Click here</span></p>
              : <p>Switch to Admin Login <span onClick={() => setState('Admin')}>Click here</span></p>
          }
        </form> 
      </div>
    </div>
  );
};

export default Login;