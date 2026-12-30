import { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './Admin.module.css';

export default function AdminStudents() {
  const [students, setStudents] = useState([]);

  // Fetch all registered students from json-server
  useEffect(() => {
    axios
      .get('http://localhost:5000/students')
      .then((res) => {
        setStudents(res.data);
      })
      .catch(() => {
        alert('Could not load students list.');
      });
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Registered Students ({students.length})</h2>

      {students.length === 0 ? (
        <p className={styles.empty}>No students registered yet.</p>
      ) : (
        <div className={styles.tableBox}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>College ID</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.id}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.collegeId}</td>
                  <td>{student.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
