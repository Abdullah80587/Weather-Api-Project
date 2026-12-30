// const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
// export const getWeather = async (city) => {
//   const response = await fetch(
//     `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}`,
//     {
//       method: "GET",
//     },
//   );

//   const data = await response.json();
//   if (!response.ok) {
//     throw new Error(data.message || "Weather data not found");
//   }
//   return data;
// };

// const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// export const fetchApi = createAsyncThunk("fetchApi", async () => {
//   const response = await fetch(
//     "https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}",
//   );
//   return response.json();
// });

// const ApiSlice = createSlice({
//   name: "Weather",
//   initialState: {
//     isLoading: false,
//     data: null,
//     isError: false,
//   },
//   extraReducers: (builder) => {
//     builder.addCase(fetchApi.pending, (state) => {
//       state.isLoading = true;
//     });
//     builder.addCase(fetchApi.fulfilled, (state, action) => {
//       state.isLoading = false;
//       state.data = action.payload;
//     });
//     builder.addCase(fetchApi.rejected, (state, action) => {
//       console.log("Error", action.payload);
//       state.isError = true;
//     });
//   },
// });

// export default ApiSlice.reducer;

// https://jsonplaceholder.typicode.com/posts
// `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`,
