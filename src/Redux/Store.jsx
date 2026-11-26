import { configureStore } from '@reduxjs/toolkit'
import authSlice from './authSlice'
import userSlice from './userSlice'

export const Store = configureStore({
  reducer: {
    auth: authSlice,
    users: userSlice
  }
})