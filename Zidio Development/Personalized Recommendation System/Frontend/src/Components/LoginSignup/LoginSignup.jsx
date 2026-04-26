import React, { useState } from 'react';
import './LoginSignup.css';
import { useNavigate } from 'react-router-dom';
import user_icon from '../../assets/person.png';
import email_icon from '../../assets/email.png';
import password_icon from '../../assets/password.png';
import axios from 'axios';

const LoginSignup = () => {
  const [action, setAction] = useState('Sign Up');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    const endpoint = action === 'Login' ? '/auth/login' : '/auth/signup';

    try {
      const res = await axios.post(`http://localhost:8000${endpoint}`, {
        email,
        password
      });

      if (action === 'Login') {
        localStorage.setItem('token', res.data.access_token);
        setMessage('Login successful. Welcome! Password saved securely.');
        setTimeout(() => navigate('/'), 1500); // redirect to Home after 1.5s
      } else {
        setMessage('Signup successful! Please log in.');
        setAction('Login');
      }
    } catch (err) {
      const detail = err.response?.data?.detail || 'Server error';
      setMessage(`Error: ${detail}`);
    }
  };

  return (
    <div className='container'>
      <div className="headers">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>

      <div className="inputs">
        {action === 'Login' ? null : (
          <div className="input">
            <img src={user_icon} alt="user" />
            <input type="text" placeholder='Name (optional)' value={name} onChange={(e) => setName(e.target.value)} />
          </div>
        )}

        <div className="input">
          <img src={email_icon} alt="email" />
          <input type="email" placeholder='Email Id' value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="input">
          <img src={password_icon} alt="password" />
          <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
      </div>

      {action === 'Sign Up' ? null : (
        <div className="forget-password">
          Lost password? <span>Click Here!</span>
        </div>
      )}

      {message && <div className="message">{message}</div>}

      <div className="submit-container">
        <div className={action === 'Login' ? 'submit gray' : 'submit'} onClick={() => setAction('Sign Up')}>
          Sign Up
        </div>
        <div className={action === 'Sign Up' ? 'submit gray' : 'submit'} onClick={() => setAction('Login')}>
          Login
        </div>
      </div>

      <div className="submit-btn" onClick={handleSubmit}>
        {action}
      </div>
    </div>
  );
};

export default LoginSignup;
