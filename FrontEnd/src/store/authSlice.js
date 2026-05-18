import { createSlice } from '@reduxjs/toolkit'

const storedSession = localStorage.getItem('session')

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: storedSession ? JSON.parse(storedSession) : null,
    isAuthenticated: !!storedSession,
  },
  reducers: {
    login: (state, action) => {
      const { nombre, email } = action.payload
      const session = { nombre, email }
      localStorage.setItem('session', JSON.stringify(session))
      state.user = session
      state.isAuthenticated = true
    },
    logout: (state) => {
      localStorage.removeItem('session')
      state.user = null
      state.isAuthenticated = false
    },
  },
})

export const { login, logout } = authSlice.actions

export const selectUser = (state) => state.auth.user
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated

export default authSlice.reducer
