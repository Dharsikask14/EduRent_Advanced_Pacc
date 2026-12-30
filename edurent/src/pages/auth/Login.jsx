import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './Login.module.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    
    axios.get('http://localhost:5000/admins').then((res) => {
      const admin = res.data.find(
        (u) => u.email === email && u.password === password
      );

      if (admin) {
        localStorage.setItem('user', JSON.stringify(admin));
        localStorage.setItem('role', 'admin');
        navigate('/admin');
      } else {
        
        axios.get('http://localhost:5000/students').then((res) => {
          const student = res.data.find(
            (u) => u.email === email && u.password === password
          );

          if (student) {
            localStorage.setItem('user', JSON.stringify(student));
            localStorage.setItem('role', 'student');
            navigate('/home');
          } else {
            alert('Invalid Email or Password!');
          }
        });
      }
    });
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>EduRent</h1>
        <p className={styles.subtitle}>Login to your account</p>

        <form onSubmit={handleLogin} className={styles.form}>
          <div className={styles.inputGroup}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Login
          </button>
        </form>

        <p className={styles.switchText}>
          New student? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}
