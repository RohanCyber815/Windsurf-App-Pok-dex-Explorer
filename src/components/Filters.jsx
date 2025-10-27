import React, { useEffect, useState } from 'react';
import { GENERATIONS, SORT_OPTIONS } from '../utils/constants';
import { fetchAllTypes } from '../services/pokeapi';
import { capitalize } from '../utils/helpers';

const Filters = ({ 
  selectedType, 
  onTypeChange, 
  selectedGeneration, 
  onGenerationChange,
  sortBy,
  onSortChange,
  showFavoritesOnly,
  onShowFavoritesToggle
}) => {
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTypes = async () => {
      try {
        const typesData = await fetchAllTypes();
        setTypes(typesData);
      } catch (error) {
        console.error('Error loading types:', error);
      } finally {
        setLoading(false);
      }
    };

    loadTypes();
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-md p-4 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Type Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Type
          </label>
          <select
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            disabled={loading}
          >
            <option value="">All Types</option>
            {types.map((type) => (
              <option key={type.name} value={type.name}>
                {capitalize(type.name)}
              </option>
            ))}
          </select>
        </div>

        {/* Generation Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Generation
          </label>
          <select
            value={selectedGeneration}
            onChange={(e) => onGenerationChange(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="">All Generations</option>
            {GENERATIONS.map((gen) => (
              <option key={gen.value} value={gen.value}>
                Gen {gen.value} ({gen.range})
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Favorites Toggle */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Favorites
          </label>
          <button
            onClick={onShowFavoritesToggle}
            className={`w-full px-4 py-2 rounded-lg font-medium transition-all ${
              showFavoritesOnly
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {showFavoritesOnly ? '❤️ Favorites Only' : '🤍 Show All'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Filters;
