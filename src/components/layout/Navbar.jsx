import React from 'react';
import { FaBars } from 'react-icons/fa';

// Responsive navbar component for mobile view
const Navbar = ({ onMenuClick }) => {
  return (
    <div className="bg-white shadow-md fixed top-0 left-0 right-0 z-10 md:hidden">
      <div className="flex items-center justify-between p-4">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <FaBars className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-gray-800">YOU Factors</h1>
        <div className="w-10" /> {/* Spacer for alignment */}
      </div>
    </div>
  );
};

export default Navbar;