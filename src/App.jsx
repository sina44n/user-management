
import { Routes, Route, Navigate } from 'react-router-dom'
import Register from './Pages/Register'
import Login from './Pages/Login'
import Profile from './Pages/Profile'
import EditProfile from './Pages/EditProfile'
import ChangePassword from './Pages/ChangePassword'
import AdminRoute from './AdminRoute'
import AdminDashboard from './Pages1/AdminDashboard'
import AdminUsers from './Pages1/AdminUsers'
import UserDetails from './Pages1/UserDetails'





function App() {
  return (
    <Routes>


      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/edit-profile" element={<EditProfile />} />
      <Route path="/change-password" element={<ChangePassword />} />

      {/* Admin Protected Routes */}
      <Route element={<AdminRoute />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/users/:id" element={<UserDetails />} />
      </Route>


      
    </Routes>
  )
}

export default App
