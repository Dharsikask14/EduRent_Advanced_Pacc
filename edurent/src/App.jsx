import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Home from './pages/student/Home';
import AddItem from './pages/student/AddItem';
import ItemDetails from './pages/student/ItemDetails';
import Dashboard from './pages/student/StudentDashboard';
import AdminStudents from './pages/admin/AdminStudents';
import AdminItems from './pages/admin/AdminItems';
import Navbar from './components/Navbar';
import Nomatch from './components/Nomatch';

function Auth() {
  const user = localStorage.getItem('user');
  if (!user) return <Navigate to="/login" />;
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<Auth />}>
          <Route path="/home" element={<Home />} />
          <Route path="/add-item" element={<AddItem />} />
          <Route path="/item/:id" element={<ItemDetails />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminStudents />} />
          <Route path="/admin/items" element={<AdminItems />} />
        </Route>

        <Route path="*" element={<Nomatch />} />
      </Routes>
    </BrowserRouter>
  );
}
