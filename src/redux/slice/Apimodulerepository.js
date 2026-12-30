import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchWeatherApi } from "./Api";

export const fetchWeather = createAsyncThunk(
  "Api/fetchWeather",
  async (city, { rejectWithValue }) => {
    try {
      return await fetchWeatherApi(city);
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

const ApiSlice = createSlice({
  name: "Api",
  initialState: {
    data: null,
    isLoading: false,
    error: null,
  },

  reducers: {
    clearWeather: (state) => {
      state.data = null;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchWeather.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });

    builder.addCase(fetchWeather.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = null;
    });

    builder.addCase(fetchWeather.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload || action.error.message;
    });
  },
});

export const { clearWeather } = ApiSlice.actions;
export default ApiSlice.reducer;
