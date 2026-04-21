import React from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FaUserCircle, FaEnvelope, FaCalendarAlt, FaUserTag } from 'react-icons/fa';

// Profile Page Component
const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-800">Profile Page</h1>
          <p className="text-gray-600 mt-2">View your profile information</p>
        </motion.div>
        
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          {/* Cover Image */}
          <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>
          
          {/* Profile Content */}
          <div className="relative px-6 pb-6">
            {/* Avatar */}
            <div className="absolute top-[-140px] left-6">
              <div className="w-32 h-32 bg-white rounded-full p-1 shadow-lg">
                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <FaUserCircle className="w-24 h-24 text-white" />
                </div>
              </div>
            </div>
            
            {/* User Details */}
            <div className="mt-20">
              <h2 className="text-2xl font-bold text-gray-800">
                {user?.username || 'Guest User'}
              </h2>
              <p className="text-gray-600 mt-1">Member</p>
            </div>
            
            {/* Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <FaEnvelope className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">{user?.email || 'user@example.com'}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <FaUserTag className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-500">Role</p>
                  <p className="font-medium">Customer</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <FaCalendarAlt className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-500">Member Since</p>
                  <p className="font-medium">{new Date().toLocaleDateString()}</p>
                </div>
              </div>
            </div>
            
            {/* Simple Text Display */}
            <div className="mt-8 p-4 bg-blue-50 rounded-lg text-center">
              <p className="text-blue-800 font-medium">
                Welcome to your profile page! 🎉
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;