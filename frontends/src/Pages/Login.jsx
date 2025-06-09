import React, { useContext, useEffect, useState } from 'react';
import './Login.css';
import { AppContext } from '../Context/AppContent';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { backendUrl, token, setToken } = useContext(AppContext);
  const [state, setState] = useState('Login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [justRegistered, setJustRegistered] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // ✅ New state for toggling password
  const navigate = useNavigate();

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      const endpoint = state === 'Sign Up' ? '/api/user/register' : '/api/user/login';
      const payload = state === 'Sign Up' ? { name, email, password } : { email, password };

      const { data } = await axios.post(`${backendUrl}${endpoint}`, payload);

      if (data.success) {
        if (state === 'Sign Up') {
          toast.success('Registration successful! Please login.');
          setJustRegistered(true);
          setState('Login');
          setEmail(email);
          setPassword('');
        } else {
          localStorage.setItem('token', data.token);
          setToken(data.token);
          toast.success('Login successful!');
          navigate('/');
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    if (token) {
      navigate('/');
    }
  }, [token, navigate]);

  return (
    <div className="form-container">
      <form className="form" onSubmit={onSubmitHandler}>
        <div className="form-text">
          <h2>{state === 'Sign Up' ? 'Create Account' : 'Login'}</h2>
          {justRegistered && state === 'Login' && (
            <div className="success-message">
              Registration successful! Please login with your credentials.
            </div>
          )}
          {state === 'Sign Up' ? (
            <h3>Sign Up</h3>
          ) : (
            <h3>Please login to book appointment</h3>
          )}
          {state === 'Sign Up' && (
            <div className="form-fullName">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                onChange={(e) => setName(e.target.value)}
                value={name}
                required
              />
            </div>
          )}
          <div className="form-email">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
            />
          </div>
          <div className="form-password">
            <label htmlFor="password">Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
            />
            <div className="toggle-password">
              <input
                type="checkbox"
                id="showPassword"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />
              <label htmlFor="showPassword">Show Password</label>
            </div>
          </div>
          <div className="button">
            <button type="submit">
              {state === 'Sign Up' ? 'Create Account' : 'Login'}
            </button>
          </div>
          <div className="account-message">
            {state === 'Sign Up' ? (
              <p>
                Already have an account?{' '}
                <span
                  className="link"
                  onClick={() => {
                    setState('Login');
                    setJustRegistered(false);
                  }}
                >
                  Login here
                </span>
              </p>
            ) : (
              <p>
                Create a new account?{' '}
                <span
                  className="link"
                  onClick={() => {
                    setState('Sign Up');
                    setJustRegistered(false);
                  }}
                >
                  click here
                </span>
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;
