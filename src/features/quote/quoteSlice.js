import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

const initialState = {
  text: '',
  author: '',
  status: 'idle',
  error: null,
}
export const getQuote = createAsyncThunk('quote/getQuote', async () => {
  const quotes = await axios.get(
    `https://api.allorigins.win/raw?url=https://zenquotes.io/api/random?nocache=${Date.now()}`
  )
  return quotes.data
})

const quoteSlice = createSlice({
  name: 'quote',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getQuote.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(getQuote.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const data = action.payload[0]
        state.text = data.q
        state.author = data.a
      })
      .addCase(getQuote.rejected, (state, action) => {
        state.status = 'error'
        state.error = action.error.message
      })
  },
})

export default quoteSlice.reducer
