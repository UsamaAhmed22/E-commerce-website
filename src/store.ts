import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./features/cartSlice"
import favouriteReducer from "./features/favouriteSlice"
import authReducer from "./features/authSlice"
import themeReducer from "./features/themeSlice"

const store = configureStore({
  reducer: {
    cart: cartReducer,
    favourite: favouriteReducer,
    auth: authReducer,
    theme: themeReducer
  }
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;