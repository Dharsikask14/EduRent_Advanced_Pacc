import { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './Admin.module.css';

export default function AdminItems() {
  const [items, setItems] = useState([]);

  // Fetch all study items from json-server
  useEffect(() => {
    axios
      .get('http://localhost:5000/items')
      .then((res) => {
        setItems(res.data);
      })
      .catch(() => {
        alert('Could not load items list.');
      });
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>All Listed Items ({items.length})</h2>

      {items.length === 0 ? (
        <p className={styles.empty}>No items listed yet.</p>
      ) : (
        <div className={styles.tableBox}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Category</th>
                <th>Condition</th>
                <th>Lender</th>
                <th>Pickup Spot</th>
                <th>Dates</th>
                <th>Status</th>
                <th>Borrower</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.title}</td>
                  <td>{item.category}</td>
                  <td>{item.condition}</td>
                  <td>{item.lenderName}</td>
                  <td>{item.pickupSpot}</td>
                  <td>
                    {item.pickupDate && item.returnDate
                      ? `${item.pickupDate} to ${item.returnDate}`
                      : 'N/A'}
                  </td>
                  <td>
                    <span
                      className={
                        item.status === 'Available'
                          ? styles.badgeAvailable
                          : styles.badgeBusy
                      }
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>{item.borrowerName || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
