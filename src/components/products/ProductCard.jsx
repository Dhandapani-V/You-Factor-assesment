import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FaPlus, FaMinus, FaShoppingCart } from 'react-icons/fa';
import { addToCart, increaseQuantity, decreaseQuantity } from '../../store/slices/cartSlice';
import toast from 'react-hot-toast';

// Product card component with add/remove functionality
const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [isHovered, setIsHovered] = useState(false);
  
  // Find if product is already in cart
  const cartItem = cartItems.find(item => item.id === product.id);
  const quantity = cartItem?.quantity || 0;
  
  // Handle add to cart action
  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart!`);
  };
  
  // Handle increase quantity
  const handleIncrease = () => {
    dispatch(increaseQuantity(product.id));
    toast.success(`${product.name} quantity increased`);
  };
  
  // Handle decrease quantity
  const handleDecrease = () => {
    dispatch(decreaseQuantity(product.id));
    if (quantity === 1) {
      toast.success(`${product.name} removed from cart`);
    } else {
      toast.success(`${product.name} quantity decreased`);
    }
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)' }}
        />
        {/* Rating Badge */}
        <div className="absolute top-2 right-2 bg-yellow-400 text-gray-800 px-2 py-1 rounded-full text-xs font-bold">
          ★ {product.rating}
        </div>
      </div>
      
      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-lg mb-2 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-blue-600">
              {product.price}
            </span>
            <span className="text-gray-500 text-sm ml-1">INR</span>
          </div>
          
          {/* Quantity Controls */}
          {quantity > 0 ? (
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={handleDecrease}
                className="p-1 hover:bg-gray-200 rounded transition-colors"
              >
                <FaMinus className="w-4 h-4 text-gray-600" />
              </button>
              <span className="font-semibold w-8 text-center">{quantity}</span>
              <button
                onClick={handleIncrease}
                className="p-1 hover:bg-gray-200 rounded transition-colors"
              >
                <FaPlus className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAddToCart}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
            >
              <FaShoppingCart className="w-4 h-4" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;