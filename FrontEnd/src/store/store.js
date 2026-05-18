import { configureStore } from '@reduxjs/toolkit'
import favoritesReducer from './favoritesSlice'
import authReducer from './authSlice'

const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    auth: authReducer,
  },
})

export default store
