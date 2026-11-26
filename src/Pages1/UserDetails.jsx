
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import { getUsers } from '../Redux/userSlice'

function UserDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { users, loading } = useSelector(
    (state) => state.users
  )

  useEffect(() => {
    if (users.length === 0) {
      dispatch(getUsers())
    }
  }, [dispatch, users.length])

  const user = users.find(
    (item) => String(item.id) === String(id)
  )

  if (loading) {
    return <p className="p-8">Loading user details...</p>
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">
          User Not Found
        </h2>

        <button
          onClick={() => navigate('/admin/users')}
          className="bg-blue-600 text-white px-5 py-2 rounded"
        >
          Back to Users
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto">

        <button
          onClick={() => navigate('/admin/users')}
          className="mb-6 bg-gray-600 text-white px-4 py-2 rounded"
        >
          Back to Users
        </button>

        <div className="bg-white p-8 rounded-xl shadow">

          <h1 className="text-2xl font-bold mb-8 text-center">
            User Details
          </h1>

          <div className="flex flex-col items-center mb-8">

            {user.profileImage ? (
              <img
                src={user.profileImage}
                alt="Profile"
                className="w-28 h-28 rounded-full object-cover border-4 border-gray-200"
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-blue-100 flex items-center justify-center text-4xl font-bold text-blue-600">
                {user.name?.charAt(0).toUpperCase()}
              </div>
            )}

            <h2 className="text-xl font-bold mt-4">
              {user.name}
            </h2>

            <p className="text-gray-500">
              {user.email}
            </p>

          </div>

          <div className="space-y-5">

            <div className="flex justify-between border-b pb-3">
              <span className="font-semibold">User ID</span>
              <span>{user.id}</span>
            </div>

            <div className="flex justify-between border-b pb-3">
              <span className="font-semibold">Full Name</span>
              <span>{user.name}</span>
            </div>

            <div className="flex justify-between border-b pb-3">
              <span className="font-semibold">Email</span>
              <span className="break-all text-right">{user.email}</span>
            </div>

            <div className="flex justify-between border-b pb-3">
              <span className="font-semibold">Role</span>
              <span className="capitalize">{user.role}</span>
            </div>

            <div className="flex justify-between border-b pb-3">
              <span className="font-semibold">Account Status</span>

              <span className={
                user.isActive
                  ? 'text-green-600 font-semibold'
                  : 'text-red-600 font-semibold'
              }>
                {user.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>

          </div>

        </div>
      </div>
    </div>
  )
}

export default UserDetails
