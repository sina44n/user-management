
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../Redux/authSlice'

function Profile() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const user = useSelector((state) => state.auth.user)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <h2 className="text-xl font-bold mb-4">
            Please Login First
          </h2>

          <button
            onClick={() => navigate('/login')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Go to Login
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-8"> My Profile </h1>

        {user.profileImage && (
          <div className="flex justify-center mb-6">
            <img
              src={user.profileImage}
              alt="Profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-gray-200"
            />
          </div>
        )}


        {/* USER DETAILS */}
        <div className="space-y-5">

          <div>
            <p className="text-sm text-gray-500">Full Name</p>
            <h2 className="text-lg font-semibold">{user.name}</h2>
          </div>

          <div>
            <p className="text-sm text-gray-500">Email Address</p>
            <h2 className="text-lg font-semibold">{user.email}</h2>
          </div>

          <div>
            <p className="text-sm text-gray-500">Account Type</p>
            <h2 className="text-lg font-semibold">{user.role}</h2>
          </div>

          <div>
            <p className="text-sm text-gray-500">Account Status</p>

            <span className={`inline-block mt-1 px-3 py-1 rounded-full text-sm font-medium ${user.isActive
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
              }`}>
              {user.isActive ? 'Active' : 'Inactive'}
            </span>
          </div>

        </div>

        {/* ORIGINAL ACTION BUTTONS */}
        <div className="flex flex-col gap-3 mt-8">

          <button
            type="button"
            onClick={() => navigate('/edit-profile')}
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
          >
            Edit Profile
          </button>
          <button
            onClick={() => navigate('/change-password')}
            className="bg-green-600 text-white p-2 rounded"
          >
            Change Password
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full bg-red-600 text-white p-3 rounded-lg hover:bg-red-700"
          >
            Logout
          </button>

        </div>

      </div>
    </div>
  )
}

export default Profile
