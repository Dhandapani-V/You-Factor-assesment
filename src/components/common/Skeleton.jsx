import React from 'react';

// Product card skeleton loader
export const ProductSkeleton = () => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Image skeleton */}
      <div className="w-full h-48 bg-gray-200 animate-pulse" />
      <div className="p-4">
        {/* Title skeleton */}
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2 animate-pulse" />
        {/* Price skeleton */}
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-2 animate-pulse" />
        {/* Description skeleton */}
        <div className="h-3 bg-gray-200 rounded w-full mb-1 animate-pulse" />
        <div className="h-3 bg-gray-200 rounded w-2/3 animate-pulse" />
      </div>
    </div>
  );
};

// Sidebar skeleton loader
export const SidebarSkeleton = () => {
  return (
    <div className="p-4">
      {/* User info skeleton */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-gray-200 rounded-full animate-pulse" />
        <div className="flex-1">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2 animate-pulse" />
          <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse" />
        </div>
      </div>
      {/* Menu items skeleton */}
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-10 bg-gray-200 rounded mb-2 animate-pulse" />
      ))}
    </div>
  );
};

// Grid skeleton loader for products page
const SkeletonLoader = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, index) => (
          <ProductSkeleton key={index} />
        ))}
      </div>
    </div>
  );
};

export default SkeletonLoader;