
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { getUsers } from '../Redux/userSlice'
import { logout } from '../Redux/authSlice'





function AdminDashboard() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const user = useSelector((state) => state.auth.user)

  const { users, loading } = useSelector(
    (state) => state.users
  )

  useEffect(() => {
    dispatch(getUsers())
  }, [dispatch])

  const totalUsers = users.length

  const activeUsers = users.filter(
    (user) => user.isActive && user.role !== 'admin'
  ).length

  const inactiveUsers = users.filter(
    (user) => !user.isActive && user.role !== 'admin'
  ).length

  const adminUsers = users.filter(
    (user) => user.role === 'admin'
  ).length

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  const stats = [
    {
      title: 'Total Users',
      count: totalUsers,
      color: 'bg-blue-500'
    },
    {
      title: 'Active Users',
      count: activeUsers,
      color: 'bg-green-500'
    },
    {
      title: 'Inactive Users',
      count: inactiveUsers,
      color: 'bg-red-500'
    },
    {
      title: 'Admin Users',
      count: adminUsers,
      color: 'bg-purple-500'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome, {user?.name}</p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-5 py-2 rounded">Logout</button>
      </div>

      <h2 className="text-xl font-semibold mb-5">User Statistics</h2>

      {loading ? (<p>Loading statistics...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {stats.map((stat) => (
            <div key={stat.title} className="bg-white p-6 rounded-lg shadow">
              <div className={`w-10 h-2 rounded ${stat.color} mb-4`}/>

              <h3 className="text-gray-600">{stat.title}</h3>

              <p className="text-3xl font-bold mt-2">{stat.count}</p>
            </div>
          ))}

        </div>
      )}

      <div className="mt-8 bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4"> User Management</h2>

        <p className="text-gray-600 mb-4">
          Manage registered users, update accounts and control user status.
        </p>

        <button
          onClick={() => navigate('/admin/users')}
          className="bg-blue-600 text-white px-5 py-2 rounded"> Manage Users</button>
      </div>

    </div>
  )
}

export default AdminDashboard
