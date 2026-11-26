
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'

function AdminRoute() {

  const user = useSelector((state) => state.auth.user)

  if (!user) {
    return <Navigate to="/login" />
  }

  if (user.role !== 'admin') {
    return <Navigate to="/profile" />
  }

  return <Outlet />
}

export default AdminRoute
