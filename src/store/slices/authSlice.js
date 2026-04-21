import { createSlice } from '@reduxjs/toolkit';

// Initial authentication state
const initialState = {
  user: null,           // Stores user information
  isAuthenticated: false, // Tracks login status
  loading: false,       // Loading state for async operations
  error: null,          // Error message if any
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Set loading state during authentication process
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    
    // Handle successful login - stores user data
    loginSuccess: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.loading = false;
      state.error = null;
    },
    
    // Handle login failure - stores error message
    loginFailure: (state, action) => {
      state.error = action.payload;
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;
    },
    
    // Handle logout - clears all user data
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    },
    
    // Clear any existing errors
    clearError: (state) => {
      state.error = null;
    },
  },
});

// Export actions for use in components
export const { setLoading, loginSuccess, loginFailure, logout, clearError } = authSlice.actions;
export default authSlice.reducer;