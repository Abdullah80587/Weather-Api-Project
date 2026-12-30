import { configureStore } from "@reduxjs/toolkit";
import ApiReducer from "./slice/Apimodulerepository";

export const store = configureStore({
  reducer: {
    Api: ApiReducer,
  },
});
