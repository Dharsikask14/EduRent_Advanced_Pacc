import { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './StudentDashboard.module.css';

export default function StudentDashboard() {
  const [tab, setTab] = useState('borrows');
  const [items, setItems] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  const currentUser = JSON.parse(localStorage.getItem('user')) || {};

  // Fetch all items from json-server
  function loadItems() {
    axios
      .get('http://localhost:5000/items')
      .then((res) => {
        setItems(res.data);
      })
      .catch(() => {
        alert('Could not load dashboard items.');
      });
  }

  useEffect(() => {
    loadItems();
  }, []);

  // Lender approves a borrow request
  function handleApprove(itemId) {
    axios
      .patch(`http://localhost:5000/items/${itemId}`, { status: 'Borrowed' })
      .then(() => loadItems());
  }

  // Lender declines a borrow request or marks an item as returned
  function handleResetToAvailable(itemId) {
    axios
      .patch(`http://localhost:5000/items/${itemId}`, {
        status: 'Available',
        borrowerName: '',
        borrowerEmail: ''
      })
      .then(() => loadItems());
  }

  // Lender deletes an available item
  function handleDelete(itemId) {
    if (window.confirm('Are you sure you want to delete this item?')) {
      axios.delete(`http://localhost:5000/items/${itemId}`).then(() => {
        loadItems();
      });
    }
  }

  // Open the edit form with current item values (including image and dates)
  function startEdit(item) {
    setEditId(item.id);
    setEditData({
      title: item.title,
      condition: item.condition,
      pickupDate: item.pickupDate || '',
      returnDate: item.returnDate || '',
      pickupSpot: item.pickupSpot,
      description: item.description,
      image: item.image || ''
    });
  }

  // Save edited item details
  function handleSaveEdit(e) {
    e.preventDefault();
    axios.patch(`http://localhost:5000/items/${editId}`, editData).then(() => {
      setEditId(null);
      loadItems();
    });
  }

  // Split items into what I borrowed and what I listed
  const myBorrows = items.filter((item) => item.borrowerEmail === currentUser.email);
  const myListings = items.filter((item) => item.lenderEmail === currentUser.email);

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>My Activity Dashboard</h2>

      {/* Tab Buttons */}
      <div className={styles.tabs}>
        <button
          onClick={() => setTab('borrows')}
          className={tab === 'borrows' ? styles.activeTab : styles.tabBtn}
        >
          My Borrows ({myBorrows.length})
        </button>
        <button
          onClick={() => setTab('listings')}
          className={tab === 'listings' ? styles.activeTab : styles.tabBtn}
        >
          My Listings ({myListings.length})
        </button>
      </div>

      {/* Tab 1: My Borrows */}
      {tab === 'borrows' && (
        <div className={styles.list}>
          {myBorrows.length === 0 ? (
            <p className={styles.empty}>You haven't borrowed any items yet.</p>
          ) : (
            myBorrows.map((item) => (
              <div key={item.id} className={styles.rowCard}>
                <div>
                  <h3>{item.title}</h3>
                  <p>
                    Lender: {item.lenderName} | Pickup: {item.pickupSpot} |{' '}
                    {item.pickupDate || 'N/A'} to {item.returnDate || 'N/A'}
                  </p>
                </div>
                <div className={styles.borrowActions}>
                  <span className={styles.status}>{item.status}</span>
                  {item.status === 'Requested' && (
                    <button
                      onClick={() => handleResetToAvailable(item.id)}
                      className={styles.deleteBtn}
                    >
                      Cancel Request
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: My Listings (Displayed as Cards with Edit & Delete) */}
      {tab === 'listings' && (
        <>
          {myListings.length === 0 ? (
            <p className={styles.empty}>You haven't listed any items yet.</p>
          ) : (
            <div className={styles.grid}>
              {myListings.map((item) => (
                <div key={item.id} className={styles.card}>
                  {editId === item.id ? (
                    <form onSubmit={handleSaveEdit} className={styles.editForm}>
                      <h3 className={styles.editTitle}>Edit Item</h3>

                      <input
                        type="text"
                        value={editData.title}
                        onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                        placeholder="Item Title"
                        required
                      />

                      <select
                        value={editData.condition}
                        onChange={(e) =>
                          setEditData({ ...editData, condition: e.target.value })
                        }
                      >
                        <option value="Like New">Like New</option>
                        <option value="Good">Good</option>
                        <option value="Used">Used</option>
                      </select>

                      <div className={styles.editRow}>
                        <input
                          type="date"
                          value={editData.pickupDate}
                          onChange={(e) =>
                            setEditData({ ...editData, pickupDate: e.target.value })
                          }
                          required
                        />
                        <input
                          type="date"
                          min={editData.pickupDate}
                          value={editData.returnDate}
                          onChange={(e) =>
                            setEditData({ ...editData, returnDate: e.target.value })
                          }
                          required
                        />
                      </div>

                      <input
                        type="text"
                        value={editData.pickupSpot}
                        onChange={(e) =>
                          setEditData({ ...editData, pickupSpot: e.target.value })
                        }
                        placeholder="Campus Pickup Spot"
                        required
                      />

                      <input
                        type="text"
                        value={editData.description}
                        onChange={(e) =>
                          setEditData({ ...editData, description: e.target.value })
                        }
                        placeholder="Description"
                        required
                      />

                      <input
                        type="text"
                        value={editData.image}
                        onChange={(e) => setEditData({ ...editData, image: e.target.value })}
                        placeholder="Image URL (Optional)"
                      />

                      <div className={styles.actions}>
                        <button type="submit" className={styles.approveBtn}>
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditId(null)}
                          className={styles.cancelBtn}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <img
                        src={item.image || '/placeholder.svg'}
                        alt={item.title}
                        className={styles.cardImage}
                        onError={(e) => {
                          e.target.src = '/placeholder.svg';
                        }}
                      />

                      <div className={styles.cardBody}>
                        <div className={styles.topRow}>
                          <span className={styles.category}>{item.category}</span>
                          <span className={styles.status}>{item.status}</span>
                        </div>

                        <h3 className={styles.cardTitle}>{item.title}</h3>
                        <p className={styles.cardInfo}>Condition: {item.condition}</p>
                        <p className={styles.cardInfo}>
                          Pickup Date: {item.pickupDate || 'N/A'}
                        </p>
                        <p className={styles.cardInfo}>
                          Return End Date: {item.returnDate || 'N/A'}
                        </p>
                        <p className={styles.cardInfo}>Pickup Spot: {item.pickupSpot}</p>
                        {item.borrowerName && (
                          <p className={styles.cardInfo}>
                            <strong>Requested by:</strong> {item.borrowerName}
                          </p>
                        )}

                        <div className={styles.actions}>
                          {item.status === 'Requested' && (
                            <>
                              <button
                                onClick={() => handleApprove(item.id)}
                                className={styles.approveBtn}
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleResetToAvailable(item.id)}
                                className={styles.deleteBtn}
                              >
                                Decline
                              </button>
                            </>
                          )}

                          {item.status === 'Borrowed' && (
                            <button
                              onClick={() => handleResetToAvailable(item.id)}
                              className={styles.returnBtn}
                            >
                              Mark Returned
                            </button>
                          )}

                          {item.status === 'Available' && (
                            <>
                              <button
                                onClick={() => startEdit(item)}
                                className={styles.editBtn}
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(item.id)}
                                className={styles.deleteBtn}
                              >
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
