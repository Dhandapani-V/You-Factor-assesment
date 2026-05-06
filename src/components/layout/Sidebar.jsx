import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaBox, 
  FaUser, 
  FaSignOutAlt, 
  FaShoppingCart,
  FaChevronLeft,
  FaChevronRight,
  FaUserCircle
} from 'react-icons/fa';
import { logout } from '../../store/slices/authSlice';
import { clearCart } from '../../store/slices/cartSlice';
import { SidebarSkeleton } from '../common/Skeleton';

// Sidebar component with expand/collapse functionality
const Sidebar = ({ isOpen, onToggle }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { totalQuantity } = useSelector((state) => state.cart);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  
  // Simulate loading for skeleton
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const shouldHideSidebar = !isOpen && isMobile;
  
  // Handle logout action
  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    navigate('/login');
  };
  
  // Menu items configuration
  const menuItems = [
    { path: '/products', name: 'Product List', icon: FaBox },
    { path: '/profile', name: 'Profile Page', icon: FaUser },
  ];
  
  if (loading) {
    return <SidebarSkeleton />;
  }

  if (shouldHideSidebar) {
    return null;
  }
  
  return (
    <motion.div
      initial={{ width: isOpen ? 250 : 80 }}
      animate={{ width: isOpen ? 250 : 80 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="bg-gradient-to-b from-gray-900 to-gray-800 text-white h-screen fixed left-0 top-0 z-20 shadow-2xl"
    >
      <div className="h-full flex flex-col">
        {/* Toggle Button */}
        <button
          onClick={onToggle}
          className="absolute -right-3 top-8 bg-gray-800 rounded-full p-1.5 shadow-lg hover:bg-gray-700 transition-colors"
        >
          {isOpen ? <FaChevronLeft size={16} /> : <FaChevronRight size={16} />}
        </button>
        
        {/* User Profile Section */}
        <div className={`p-4 border-b border-gray-700 ${!isOpen && 'flex justify-center'}`}>
          <div className="flex items-center space-x-3">
            <FaUserCircle className="w-10 h-10 text-gray-400" />
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1"
                >
                  <p className="font-semibold text-sm">{user?.username || 'Guest User'}</p>
                  <p className="text-xs text-gray-400">{user?.email || 'user@example.com'}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        
        {/* Cart Section */}
        <div className={`p-4 border-b border-gray-700 ${!isOpen && 'flex justify-center'}`}>
          <div className="relative flex items-center">
            <FaShoppingCart className="w-6 h-6 text-gray-300" />
            {isOpen && (
            <span className="ml-3 text-sm">My Cart ({totalQuantity} items)</span>
          )}
            {totalQuantity > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -left-[-15px] bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
              >
                {totalQuantity}
              </motion.span>
            )}
          </div>
          
        </div>
        
        {/* Navigation Menu */}
        <nav className="flex-1 mt-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link to={item.path} key={item.path}>
                <motion.div
                  whileHover={{ x: 5 }}
                  className={`flex items-center space-x-3 p-3 m-2 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-blue-600 text-white' 
                      : 'hover:bg-gray-700 text-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <AnimatePresence>
                    {isOpen && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-sm"
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>
            );
          })}
        </nav>
        
        {/* Logout Button */}
        <div className={`p-4 border-t border-gray-700 ${!isOpen && 'flex justify-center'}`}>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 text-red-400 hover:text-red-300 transition-colors w-full"
          >
            <FaSignOutAlt className="w-5 h-5" />
            <AnimatePresence>
              {isOpen && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm"
                >
                  Logout
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;