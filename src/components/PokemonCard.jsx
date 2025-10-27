import React from 'react';
import { TYPE_COLORS } from '../utils/constants';
import { formatPokemonId, capitalize, isFavorite, toggleFavorite } from '../utils/helpers';

const PokemonCard = ({ pokemon, onClick, onFavoriteToggle }) => {
  const [favorite, setFavorite] = React.useState(isFavorite(pokemon.id));

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavorite(pokemon.id);
    setFavorite(!favorite);
    if (onFavoriteToggle) {
      onFavoriteToggle(pokemon.id);
    }
  };

  return (
    <div
      onClick={() => onClick(pokemon)}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden relative group"
    >
      {/* Favorite Button */}
      <button
        onClick={handleFavoriteClick}
        className="absolute top-3 right-3 z-10 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform"
        aria-label="Toggle favorite"
      >
        <svg
          className={`w-6 h-6 ${favorite ? 'fill-red-500' : 'fill-gray-300'} transition-colors`}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </button>

      {/* Pokemon Image */}
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 flex items-center justify-center h-48 relative">
        <div className="absolute top-2 left-2 text-gray-400 font-bold text-sm">
          {formatPokemonId(pokemon.id)}
        </div>
        <img
          src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
          alt={pokemon.name}
          className="w-32 h-32 object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      {/* Pokemon Info */}
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2 capitalize text-center">
          {pokemon.name}
        </h3>

        {/* Type Badges */}
        <div className="flex gap-2 justify-center flex-wrap">
          {pokemon.types.map((type) => (
            <span
              key={type.type.name}
              className="px-3 py-1 rounded-full text-white text-sm font-semibold shadow-md"
              style={{ backgroundColor: TYPE_COLORS[type.type.name] }}
            >
              {capitalize(type.type.name)}
            </span>
          ))}
        </div>

        {/* Stats Preview */}
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
          <div>
            <div className="text-gray-500">HP</div>
            <div className="font-bold text-gray-800">
              {pokemon.stats.find(s => s.stat.name === 'hp')?.base_stat}
            </div>
          </div>
          <div>
            <div className="text-gray-500">ATK</div>
            <div className="font-bold text-gray-800">
              {pokemon.stats.find(s => s.stat.name === 'attack')?.base_stat}
            </div>
          </div>
          <div>
            <div className="text-gray-500">DEF</div>
            <div className="font-bold text-gray-800">
              {pokemon.stats.find(s => s.stat.name === 'defense')?.base_stat}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
