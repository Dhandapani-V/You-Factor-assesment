import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FaUser, FaLock, FaShoppingCart } from 'react-icons/fa';
import { validateUsername, validatePassword, validateLoginCredentials } from '../utills/validation';
import { loginSuccess, loginFailure, setLoading, clearError } from '../store/slices/authSlice';
import toast from 'react-hot-toast';
import Loader from '../components/common/Loader';

// Login Page Component
const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, isAuthenticated, error } = useSelector((state) => state.auth);
  
  // Form state
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  
  // Error state for validation
  const [errors, setErrors] = useState({
    username: '',
    password: '',
  });
  
  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/products');
    }
  }, [isAuthenticated, navigate]);
  
  // Show error toast when authentication fails
  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);
  
  // Handle input changes with real-time validation
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Real-time validation while typing
    if (name === 'username') {
      const usernameError = validateUsername(value);
      setErrors(prev => ({ ...prev, username: usernameError }));
    } else if (name === 'password') {
      const passwordError = validatePassword(value);
      setErrors(prev => ({ ...prev, password: passwordError }));
    }
  };
  
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all fields before submission
    const usernameError = validateUsername(formData.username);
    const passwordError = validatePassword(formData.password);
    
    setErrors({
      username: usernameError,
      password: passwordError,
    });
    
    // Check if there are any validation errors
    if (usernameError || passwordError) {
      return;
    }
    
    // Validate credentials against hardcoded values
    const credentialError = validateLoginCredentials(formData.username, formData.password);
    
    if (credentialError) {
      dispatch(loginFailure(credentialError));
      return;
    }
    
    // Simulate API call
    dispatch(setLoading(true));
    setTimeout(() => {
      // Successful login
      const userData = {
        username: formData.username,
        email: 'user@youfactors.com',
        loginTime: new Date().toISOString(),
      };
      dispatch(loginSuccess(userData));
      toast.success('Login successful! Redirecting...');
      navigate('/products');
    }, 1000);
  };
  
  if (loading) {
    return <Loader />;
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <FaShoppingCart className="w-10 h-10 text-blue-600" />
          </motion.div>
          <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
          <p className="text-blue-100 mt-2">Please sign in to continue</p>
        </div>
        
        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Username Field */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              <FaUser className="inline mr-2" />
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.username ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'
              }`}
              placeholder="Enter username"
            />
            {/* Real-time error message */}
            {errors.username && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm mt-1"
              >
                {errors.username}
              </motion.p>
            )}
          </div>
          
          {/* Password Field */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              <FaLock className="inline mr-2" />
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.password ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:ring-blue-200'
              }`}
              placeholder="Enter password"
            />
            {/* Real-time error message */}
            {errors.password && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 text-sm mt-1"
              >
                {errors.password}
              </motion.p>
            )}
          </div>
          
          {/* Demo Credentials Info */}
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Demo Credentials:</strong><br />
              Username: youfactors<br />
              Password: you@1234
            </p>
          </div>
          
          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            Sign In
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;