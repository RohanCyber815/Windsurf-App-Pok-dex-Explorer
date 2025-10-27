import React from 'react';

const PokemonCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse">
      {/* Image Skeleton */}
      <div className="bg-gray-200 h-48 flex items-center justify-center">
        <div className="w-32 h-32 bg-gray-300 rounded-full"></div>
      </div>

      {/* Info Skeleton */}
      <div className="p-4">
        {/* Name */}
        <div className="h-6 bg-gray-300 rounded w-3/4 mx-auto mb-3"></div>

        {/* Type Badges */}
        <div className="flex gap-2 justify-center mb-3">
          <div className="h-6 w-20 bg-gray-300 rounded-full"></div>
          <div className="h-6 w-20 bg-gray-300 rounded-full"></div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          <div className="h-8 bg-gray-200 rounded"></div>
          <div className="h-8 bg-gray-200 rounded"></div>
          <div className="h-8 bg-gray-200 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default PokemonCardSkeleton;
