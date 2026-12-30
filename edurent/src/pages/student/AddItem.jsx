import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './AddItem.module.css';

export default function AddItem() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Textbooks');
  const [condition, setCondition] = useState('Good');
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [pickupSpot, setPickupSpot] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem('user')) || {};

  // Save the new item to json-server
  function handleSubmit(e) {
    e.preventDefault();

    const newItem = {
      title,
      category,
      condition,
      pickupDate,
      returnDate,
      pickupSpot,
      description,
      image,
      lenderName: currentUser.name,
      lenderEmail: currentUser.email,
      status: 'Available'
    };

    axios
      .post('http://localhost:5000/items', newItem)
      .then(() => {
        alert('Item added successfully!');
        navigate('/home');
      })
      .catch(() => {
        alert('Failed to add item. Please try again.');
      });
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.heading}>Share / List an Item</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.group}>
            <label>Item Title</label>
            <input
              type="text"
              placeholder="e.g. Engineering Mathematics Book"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className={styles.row}>
            <div className={styles.group}>
              <label>Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="Textbooks">Textbooks</option>
                <option value="Notes">Notes</option>
                <option value="Lab Gear">Lab Gear</option>
              </select>
            </div>

            <div className={styles.group}>
              <label>Condition</label>
              <select value={condition} onChange={(e) => setCondition(e.target.value)}>
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Used">Used</option>
              </select>
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.group}>
              <label>Pickup Date</label>
              <input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                required
              />
            </div>

            <div className={styles.group}>
              <label>Return End Date</label>
              <input
                type="date"
                min={pickupDate}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                required
              />
            </div>
          </div>

          <div className={styles.group}>
            <label>Campus Pickup Spot</label>
            <input
              type="text"
              placeholder="e.g. Main Library"
              value={pickupSpot}
              onChange={(e) => setPickupSpot(e.target.value)}
              required
            />
          </div>

          <div className={styles.group}>
            <label>Description</label>
            <textarea
              rows="2"
              placeholder="Short details about the item..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className={styles.group}>
            <label>Image URL (Optional)</label>
            <input
              type="text"
              placeholder="https://example.com/image.jpg"
              value={image}
              onChange={(e) => setImage(e.target.value)}
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Post Item
          </button>
        </form>
      </div>
    </div>
  );
}
