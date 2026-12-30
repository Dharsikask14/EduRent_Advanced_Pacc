import { NavLink, useNavigate } from 'react-router-dom';
import styles from './Navbar.module.css';

export default function Navbar() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem('user')) || {};
  const role = localStorage.getItem('role');

  function handleLogout() {
    localStorage.clear();
    navigate('/login');
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>EduRent</div>

      <div className={styles.links}>
        {role === 'admin' ? (
          <>
            <NavLink
              to="/admin"
              end
              className={({ isActive }) => (isActive ? styles.activeLink : '')}
            >
              Students
            </NavLink>
            <NavLink
              to="/admin/items"
              className={({ isActive }) => (isActive ? styles.activeLink : '')}
            >
              Items
            </NavLink>
          </>
        ) : (
          <>
            <NavLink
              to="/home"
              className={({ isActive }) => (isActive ? styles.activeLink : '')}
            >
              Home
            </NavLink>
            <NavLink
              to="/add-item"
              className={({ isActive }) => (isActive ? styles.activeLink : '')}
            >
              Add Item
            </NavLink>
            <NavLink
              to="/dashboard"
              className={({ isActive }) => (isActive ? styles.activeLink : '')}
            >
              Dashboard
            </NavLink>
          </>
        )}
        {currentUser.name && (
          <span className={styles.userBadge}>Hi, {currentUser.name}</span>
        )}
        <button onClick={handleLogout} className={styles.logoutBtn}>
          Logout
        </button>
      </div>
    </nav>
  );
}
