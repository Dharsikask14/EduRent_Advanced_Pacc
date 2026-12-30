import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './ItemDetails.module.css';

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const currentUser = JSON.parse(localStorage.getItem('user')) || {};

  // Load the selected item by its ID from the URL
  useEffect(() => {
    axios
      .get(`http://localhost:5000/items/${id}`)
      .then((res) => {
        setItem(res.data);
      })
      .catch(() => {
        alert('Could not load item details.');
      });
  }, [id]);

  // Send a borrow request by updating item status and adding a rental record
  function handleBorrow() {
    axios
      .patch(`http://localhost:5000/items/${id}`, {
        status: 'Requested',
        borrowerName: currentUser.name,
        borrowerEmail: currentUser.email
      })
      .then(() => {
        return axios.post('http://localhost:5000/rentals', {
          itemId: item.id,
          itemTitle: item.title,
          lenderEmail: item.lenderEmail,
          borrowerName: currentUser.name,
          borrowerEmail: currentUser.email,
          status: 'Requested'
        });
      })
      .then(() => {
        alert('Borrow request sent!');
        navigate('/dashboard');
      })
      .catch(() => {
        alert('Failed to send borrow request.');
      });
  }

  // Cancel a borrow request and make the item available again
  function handleCancelRequest() {
    axios
      .patch(`http://localhost:5000/items/${id}`, {
        status: 'Available',
        borrowerName: '',
        borrowerEmail: ''
      })
      .then((res) => {
        setItem(res.data);
        alert('Borrow request cancelled.');
      })
      .catch(() => {
        alert('Failed to cancel request.');
      });
  }

  if (!item) return <p className={styles.loading}>Loading...</p>;

  const isOwner = item.lenderEmail === currentUser.email;
  const isBorrower = item.borrowerEmail === currentUser.email;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <img
          src={item.image || '/placeholder.svg'}
          alt={item.title}
          className={styles.image}
          onError={(e) => {
            e.target.src = '/placeholder.svg';
          }}
        />

        <div className={styles.content}>
          <span className={styles.category}>{item.category}</span>
          <h2 className={styles.title}>{item.title}</h2>
          <p className={styles.desc}>{item.description}</p>

          <div className={styles.detailsBox}>
            <p><strong>Condition:</strong> {item.condition}</p>
            <p><strong>Pickup Date:</strong> {item.pickupDate || 'Not specified'}</p>
            <p><strong>Return End Date:</strong> {item.returnDate || 'Not specified'}</p>
            <p><strong>Campus Pickup Spot:</strong> {item.pickupSpot}</p>
            <p><strong>Lender:</strong> {item.lenderName} ({item.lenderEmail})</p>
            <p><strong>Status:</strong> {item.status}</p>
          </div>

          {!isOwner && item.status === 'Available' && (
            <button onClick={handleBorrow} className={styles.borrowBtn}>
              Request to Borrow
            </button>
          )}

          {isOwner && <p className={styles.note}>This is your own listed item.</p>}

          {!isOwner && item.status === 'Requested' && isBorrower && (
            <div className={styles.borrowActions}>
              <button type="button" className={styles.requestedBtn} disabled>
                Requested
              </button>
              <button onClick={handleCancelRequest} className={styles.cancelBtn}>
                Cancel Request
              </button>
            </div>
          )}

          {!isOwner && item.status !== 'Available' && !isBorrower && (
            <p className={styles.note}>Currently {item.status}.</p>
          )}
        </div>
      </div>
    </div>
  );
}
