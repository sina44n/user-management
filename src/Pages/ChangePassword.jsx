
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import { updateUser } from '../Redux/userSlice'
import { updateCurrentUser } from '../Redux/authSlice'

function ChangePassword() {

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const user = useSelector((state) => state.auth.user)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleChangePassword = async (e) => {
    e.preventDefault()

    if (currentPassword !== user.password) {
      alert('Current password is incorrect')
      return
    }

    if (newPassword !== confirmPassword) {
      alert('New passwords do not match')
      return
    }

    if (newPassword.length < 6) {
      alert('Password must be at least 6 characters')
      return
    }

    const updatedData = {
      ...user,
      password: newPassword
    }

    const result = await dispatch(updateUser(updatedData))

    if (updateUser.fulfilled.match(result)) {
      dispatch(updateCurrentUser(result.payload))

      alert('Password changed successfully')

      navigate('/profile')
    } else {
      alert('Password change failed')
    }
  }

  if (!user) {
    return <p>Please login first</p>
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">

        <h1 className="text-2xl font-bold text-center mb-6">
          Change Password
        </h1>

        <form onSubmit={handleChangePassword}>

          <label className="block mb-2">
            Current Password
          </label>

          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full border p-2 rounded mb-4"
            required
          />

          <label className="block mb-2">
            New Password
          </label>

          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full border p-2 rounded mb-4"
            required
          />

          <label className="block mb-2">
            Confirm New Password
          </label>

          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full border p-2 rounded mb-5"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            Change Password
          </button>

        </form>

        <button
          type="button"
          onClick={() => navigate('/profile')}
          className="w-full mt-3 border p-2 rounded"
        >
          Cancel
        </button>

      </div>
    </div>
  )
}

export default ChangePassword
