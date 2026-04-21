import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import cartReducer from './slices/cartSlice';

// Configure Redux store with all reducers
export const store = configureStore({
  reducer: {
    auth: authReducer,    // Handles authentication state
    cart: cartReducer,    // Handles shopping cart state
  },
  // Middleware is automatically added by configureStore
  devTools: process.env.NODE_ENV !== 'production', // Enable Redux DevTools in development
});

export default store;