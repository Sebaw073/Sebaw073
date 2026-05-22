import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { favoritosService } from '../services/favoritosService'

export const fetchFavorites = createAsyncThunk('favorites/fetch', async () => {
  return await favoritosService.getAll()
})

export const toggleFavorite = createAsyncThunk('favorites/toggle', async (productId, { getState }) => {
  const { favorites } = getState()
  const isFavorite = favorites.items.some((p) => p.id === productId)

  if (isFavorite) {
    await favoritosService.remove(productId)
    return { action: 'remove', productId }
  } else {
    const product = await favoritosService.add(productId)
    return { action: 'add', product }
  }
})

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    items: [],
    loading: false,
  },
  reducers: {
    clearFavorites: (state) => {
      state.items = []
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavorites.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchFavorites.fulfilled, (state, action) => {
        state.items = action.payload
        state.loading = false
      })
      .addCase(fetchFavorites.rejected, (state) => {
        state.loading = false
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        const { action: type, productId, product } = action.payload
        if (type === 'add') {
          state.items.push(product)
        } else {
          state.items = state.items.filter((p) => p.id !== productId)
        }
      })
  },
})

export const { clearFavorites } = favoritesSlice.actions
export const selectFavoriteIds = (state) => state.favorites.items.map((p) => p.id)
export const selectFavoriteProducts = (state) => state.favorites.items
export const selectIsFavorite = (id) => (state) =>
  state.favorites.items.some((p) => p.id === id)
export default favoritesSlice.reducer
