
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import { updateUser } from '../Redux/userSlice'
import { updateCurrentUser } from '../Redux/authSlice'

function EditProfile() {

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const user = useSelector((state) => state.auth.user)

  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [profileImage, setProfileImage] = useState(
    user?.profileImage || ''
  )

  // Select and resize image
  const handleImageChange = (e) => {
    const file = e.target.files[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image')
      return
    }

    const reader = new FileReader()

    reader.onload = (event) => {
      const img = new Image()

      img.onload = () => {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')

        canvas.width = 150
        canvas.height = 150

        ctx.drawImage(img, 0, 0, 150, 150)

        const compressedImage = canvas.toDataURL(
          'image/jpeg',
          0.5
        )

        setProfileImage(compressedImage)
      }

      img.src = event.target.result
    }

    reader.readAsDataURL(file)
  }

  // Update profile
  const handleUpdate = async (e) => {
    e.preventDefault()

    if (!user) {
      alert('Please login first')
      return
    }

    const updatedData = {
      id: user.id,
      name,
      email,
      profileImage
    }

    const result = await dispatch(updateUser(updatedData))

    if (updateUser.fulfilled.match(result)) {
      dispatch(updateCurrentUser(result.payload))

      alert('Profile updated successfully')
      navigate('/profile')
    } else {
      alert('Profile update failed')
    }
  }

  if (!user) {
    return <p>Please login first</p>
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Edit Profile
        </h1>

        <form onSubmit={handleUpdate}>

          {/* Profile Picture */}
          <label className="block mb-2">
            Profile Picture
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border p-2 rounded mb-4"
          />

          {/* Image Preview */}
          {profileImage && (
            <div className="flex justify-center mb-5">
              <img
                src={profileImage}
                alt="Profile Preview"
                className="w-28 h-28 rounded-full object-cover border-4 border-gray-200"
              />
            </div>
          )}

          {/* Name */}
          <label className="block mb-2">
            Full Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-2 rounded mb-4"
            required
          />

          {/* Email */}
          <label className="block mb-2">
            Email
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-2 rounded mb-5"
            required
          />

          {/* Save Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            Save Changes
          </button>

        </form>

        {/* Cancel Button */}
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

export default EditProfile
