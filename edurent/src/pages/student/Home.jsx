import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import styles from './Home.module.css';

export default function Home() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const currentUser = JSON.parse(localStorage.getItem('user')) || {};

  // Load all items from json-server when the page opens
  function loadItems() {
    axios
      .get('http://localhost:5000/items')
      .then((res) => {
        setItems(res.data);
      })
      .catch(() => {
        alert('Could not load items. Make sure json-server is running.');
      });
  }

  useEffect(() => {
    loadItems();
  }, []);

  // Borrower cancels their own pending request
  function handleCancelRequest(itemId) {
    axios
      .patch(`http://localhost:5000/items/${itemId}`, {
        status: 'Available',
        borrowerName: '',
        borrowerEmail: ''
      })
      .then(() => {
        loadItems();
      });
  }

  // Show only other students' items, then filter by search and category
  const filteredItems = items.filter((item) => {
    const isOtherStudentItem = item.lenderEmail !== currentUser.email;
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || item.category === category;
    return isOtherStudentItem && matchesSearch && matchesCategory;
  });

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Browse Study Materials</h2>

      {/* Search & Category Filter */}
      <div className={styles.controls}>
        <input
          type="text"
          placeholder="Search books, notes, lab gear..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.searchInput}
        />

        <div className={styles.filters}>
          {['All', 'Textbooks', 'Notes', 'Lab Gear'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={category === cat ? styles.activeBtn : styles.filterBtn}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      {filteredItems.length === 0 ? (
        <p className={styles.empty}>No items found.</p>
      ) : (
        <div className={styles.grid}>
          {filteredItems.map((item) => (
            <div key={item.id} className={styles.card}>
              <img
                src={item.image || '/placeholder.svg'}
                alt={item.title}
                className={styles.image}
                onError={(e) => {
                  e.target.src = '/placeholder.svg';
                }}
              />

              <div className={styles.body}>
                <div className={styles.topRow}>
                  <span className={styles.category}>{item.category}</span>
                  <span
                    className={
                      item.status === 'Available' ? styles.badgeGreen : styles.badgeOrange
                    }
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.info}>Condition: {item.condition}</p>
                <p className={styles.info}>Lender: {item.lenderName}</p>
                {item.pickupDate && item.returnDate && (
                  <p className={styles.info}>
                    Dates: {item.pickupDate} to {item.returnDate}
                  </p>
                )}

                <Link to={`/item/${item.id}`} className={styles.viewBtn}>
                  View Details
                </Link>

                {item.status === 'Requested' &&
                  item.borrowerEmail === currentUser.email && (
                    <button
                      onClick={() => handleCancelRequest(item.id)}
                      className={styles.cancelBtn}
                    >
                      Cancel Request
                    </button>
                  )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
