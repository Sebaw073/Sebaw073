import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { authService } from '../services/authService'

export const initializeAuth = createAsyncThunk('auth/initialize', async () => {
  const token = localStorage.getItem('token')
  if (!token) throw new Error('No token')
  const user = await authService.getMe()
  return user
})

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    isAuthenticated: false,
    loading: true,
  },
  reducers: {
    login: (state, action) => {
      const { user, token } = action.payload
      localStorage.setItem('token', token)
      state.user = user
      state.isAuthenticated = true
    },
    logout: (state) => {
      localStorage.removeItem('token')
      state.user = null
      state.isAuthenticated = false
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(initializeAuth.fulfilled, (state, action) => {
        state.user = action.payload
        state.isAuthenticated = true
        state.loading = false
      })
      .addCase(initializeAuth.rejected, (state) => {
        localStorage.removeItem('token')
        state.loading = false
      })
  },
})

export const { login, logout } = authSlice.actions
export const selectUser = (state) => state.auth.user
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated
export const selectIsAdmin = (state) => state.auth.user?.role === 'admin'
export const selectAuthLoading = (state) => state.auth.loading
export default authSlice.reducer
