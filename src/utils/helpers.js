// Format Pokemon ID with leading zeros
export const formatPokemonId = (id) => {
  return `#${String(id).padStart(3, '0')}`;
};

// Capitalize first letter
export const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// Get stat color based on value
export const getStatColor = (value) => {
  if (value >= 150) return '#10b981'; // green
  if (value >= 100) return '#3b82f6'; // blue
  if (value >= 50) return '#f59e0b'; // orange
  return '#ef4444'; // red
};

// Calculate stat percentage for bar
export const getStatPercentage = (value, maxValue = 255) => {
  return Math.min((value / maxValue) * 100, 100);
};

// Get Pokemon generation from ID
export const getPokemonGeneration = (id) => {
  if (id <= 151) return 1;
  if (id <= 251) return 2;
  if (id <= 386) return 3;
  if (id <= 493) return 4;
  if (id <= 649) return 5;
  if (id <= 721) return 6;
  if (id <= 809) return 7;
  if (id <= 905) return 8;
  return 1;
};

// Debounce function for search
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Local storage helpers
export const getFavorites = () => {
  try {
    const favorites = localStorage.getItem('pokemonFavorites');
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('Error reading favorites:', error);
    return [];
  }
};

export const saveFavorites = (favorites) => {
  try {
    localStorage.setItem('pokemonFavorites', JSON.stringify(favorites));
  } catch (error) {
    console.error('Error saving favorites:', error);
  }
};

export const toggleFavorite = (pokemonId) => {
  const favorites = getFavorites();
  const index = favorites.indexOf(pokemonId);
  
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(pokemonId);
  }
  
  saveFavorites(favorites);
  return favorites;
};

export const isFavorite = (pokemonId) => {
  const favorites = getFavorites();
  return favorites.includes(pokemonId);
};
