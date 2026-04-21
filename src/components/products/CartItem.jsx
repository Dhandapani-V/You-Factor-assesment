import React from 'react';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';
import { increaseQuantity, decreaseQuantity, removeFromCart } from '../../store/slices/cartSlice';
import toast from 'react-hot-toast';

// Cart item component for cart management
const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  
  // Handle quantity increase
  const handleIncrease = () => {
    dispatch(increaseQuantity(item.id));
    toast.success(`${item.name} quantity increased`);
  };
  
  // Handle quantity decrease
  const handleDecrease = () => {
    dispatch(decreaseQuantity(item.id));
    if (item.quantity === 1) {
      toast.success(`${item.name} removed from cart`);
    } else {
      toast.success(`${item.name} quantity decreased`);
    }
  };
  
  // Handle item removal
  const handleRemove = () => {
    dispatch(removeFromCart(item.id));
    toast.success(`${item.name} removed from cart`);
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md mb-3"
    >
      {/* Product Image */}
      <div className="w-16 h-16 rounded-lg overflow-hidden">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </div>
      
      {/* Product Info */}
      <div className="flex-1 mx-4">
        <h4 className="font-semibold text-gray-800">{item.name}</h4>
        <p className="text-blue-600 font-bold">${item.price}</p>
      </div>
      
      {/* Quantity Controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={handleDecrease}
          className="p-1 hover:bg-gray-100 rounded transition-colors"
        >
          <FaMinus className="w-4 h-4 text-gray-600" />
        </button>
        <span className="font-semibold w-8 text-center">{item.quantity}</span>
        <button
          onClick={handleIncrease}
          className="p-1 hover:bg-gray-100 rounded transition-colors"
        >
          <FaPlus className="w-4 h-4 text-gray-600" />
        </button>
        <button
          onClick={handleRemove}
          className="ml-2 p-2 hover:bg-red-50 rounded transition-colors"
        >
          <FaTrash className="w-4 h-4 text-red-500" />
        </button>
      </div>
    </motion.div>
  );
};

export default CartItem;