import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './Login.module.css';

export default function Register() {
  const [name, setName] = useState('');
  const [collegeId, setCollegeId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // Save a new student account in json-server
  function handleRegister(e) {
    e.preventDefault();

    axios
      .get('http://localhost:5000/students')
      .then((res) => {
        const alreadyExists = res.data.find((u) => u.email === email);

        if (alreadyExists) {
          alert('This email is already registered. Please login.');
          return;
        }

        const newStudent = {
          name,
          collegeId,
          email,
          password
        };

        return axios.post('http://localhost:5000/students', newStudent).then(() => {
          alert('Registration successful! Please login.');
          navigate('/login');
        });
      })
      .catch(() => {
        alert('Registration failed. Please try again.');
      });
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>EduRent</h1>
        <p className={styles.subtitle}>Create a student account</p>

        <form onSubmit={handleRegister} className={styles.form}>
          <div className={styles.inputGroup}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label>College ID</label>
            <input
              type="text"
              placeholder="e.g. 23isr014"
              value={collegeId}
              onChange={(e) => setCollegeId(e.target.value)}
              required
            />
          </div>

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
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Register
          </button>
        </form>

        <p className={styles.switchText}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
