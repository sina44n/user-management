import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'




const API_URL = 'https://user-management-api-iwi6.onrender.com/users'

// Get all users
export const getUsers = createAsyncThunk(
  'users/getUsers',
  async () => {
    const response = await axios.get(API_URL)
    return response.data
  }
)

// Update user
export const updateUser = createAsyncThunk(
  'users/updateUser',
  async (userData, thunkAPI) => {
    try {
      const response = await axios.patch(
        `${API_URL}/${userData.id}`,
        userData
      )

      return response.data

    } catch (error) {
      console.log('Status:', error.response?.status)
      console.log('Error Data:', error.response?.data)
      console.log('Error Message:', error.message)

      return thunkAPI.rejectWithValue(
        error.response?.data || 'Profile update failed'
      )
    }
  }
)

// Delete user
export const deleteUser = createAsyncThunk(
  'users/deleteUser',
  async (id) => {
    await axios.delete(`${API_URL}/${id}`)
    return id
  }
)

const userSlice = createSlice({
  name: 'users',

  initialState: {
    users: [],
    loading: false
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(getUsers.pending, (state) => {
        state.loading = true
      })

      .addCase(getUsers.fulfilled, (state, action) => {
        state.loading = false
        state.users = action.payload
      })

      .addCase(getUsers.rejected, (state) => {
        state.loading = false
      })

      .addCase(updateUser.fulfilled, (state, action) => {
        const index = state.users.findIndex(
          (user) => user.id === action.payload.id
        )

        if (index !== -1) {
          state.users[index] = action.payload
        }
      })

      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter(
          (user) => user.id !== action.payload
        )
      })
  }
})

export default userSlice.reducer