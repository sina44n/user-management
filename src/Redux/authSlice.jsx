import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'




const API_URL ='https://user-management-api-iwi6.onrender.com/users'

// Register
export const registerUser = createAsyncThunk('auth/register',async (userData,thunkAPI) => {
    try {
      const response = await axios.get(
        `${API_URL}?email=${userData.email}`
      )

      if (response.data.length > 0) {
        return thunkAPI.rejectWithValue('Email already exists')
      }

      const newUser = {
        ...userData,
        role: 'user',
        isActive: true,
        profileImage: ''
      }

      const result = await axios.post(API_URL, newUser)

      return result.data
    } catch (error) {
      return thunkAPI.rejectWithValue('Registration failed')
    }
  }
)

// Login
// export const loginUser = createAsyncThunk(
//   'auth/login',
//   async (loginData, thunkAPI) => {
//     try {
//       const response = await axios.get(
//         `${API_URL}?email=${loginData.email}&password=${loginData.password}`
//       )

//       if (response.data.length === 0) {
//         return thunkAPI.rejectWithValue('Invalid email or password')
//       }

//       const user = response.data[0]

//       if (!user.isActive) {
//         return thunkAPI.rejectWithValue('Your account is deactivated')
//       }

//       return user
//     } catch (error) {
//       return thunkAPI.rejectWithValue('Login failed')
//     }
//   }
// )



export const loginUser = createAsyncThunk(
  'auth/login',
  async (loginData, thunkAPI) => {
    try {
      const response = await axios.get(
        `${API_URL}?email=${encodeURIComponent(loginData.email.trim())}`
      )

      console.log('API Response:', response.data)

      const user = response.data.find(
        (item) => item.password === loginData.password
      )

      if (!user) {
        return thunkAPI.rejectWithValue('Invalid email or password')
      }

      if (!user.isActive) {
        return thunkAPI.rejectWithValue('Your account is deactivated')
      }

      return user

    } catch (error) {
      console.log('Login Error:', error)

      return thunkAPI.rejectWithValue('Login failed. Check JSON Server.')
    }
  }
)





const authSlice = createSlice({
  name: 'auth',

  initialState: {
    user: null,
    loading: false,
    error: null
  },


  reducers: {
  logout: (state) => { state.user = null},
  updateCurrentUser: (state, action) => { state.user = action.payload},
},

  extraReducers: (builder) => {
    builder

      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
      })

      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false
      })

      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  }
})


export const { logout, updateCurrentUser } = authSlice.actions
export default authSlice.reducer