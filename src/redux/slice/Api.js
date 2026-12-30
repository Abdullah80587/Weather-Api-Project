import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export const fetchWeatherApi = async (city) => {
  const response = await axios.get(`${BASE_URL}/weather`, {
    params: { q: city, appid: API_KEY, units: "metric" },
  });
  return response.data;
};

// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

// export const fetchApi = createAsyncThunk(
//   "Api/fetchApi",
//   async (city, { rejectWithValue }) => {
//     try {
//       const response = await fetch(
//         `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}`,
//       );
//       const data = await response.json();

//       if (!response.ok) {
//         return rejectWithValue(data.message || "City not found");
//       }
//       return data;
//     } catch (error) {
//       return rejectWithValue(error.message || "Network error");
//     }
//   },
// );

// const initialState = {
//   data: null,
//   isLoading: false,
//   error: null,
// };

// const ApiSlice = createSlice({
//   name: "Api",
//   initialState,

//   reducers: {
//     clearWeather: (state) => {
//       state.data = null;
//       state.error = null;
//     },
//   },

//   extraReducers: (builder) => {
//     builder.addCase(fetchApi.pending, (state) => {
//       state.isLoading = true;
//       state.error = null;
//     });

//     builder.addCase(fetchApi.fulfilled, (state, action) => {
//       state.isLoading = false;
//       state.data = action.payload;
//       state.error = null;
//     });

//     builder.addCase(fetchApi.rejected, (state, action) => {
//       state.isLoading = false;
//       state.error = action.payload || action.error.message;
//     });
//   },
// });

// export const { clearWeather } = ApiSlice.actions;
// export default ApiSlice.reducer;
