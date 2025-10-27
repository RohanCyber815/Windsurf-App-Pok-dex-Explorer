import React, { useEffect, useState } from 'react';
import { TYPE_COLORS } from '../utils/constants';
import { 
  formatPokemonId, 
  capitalize, 
  getStatPercentage, 
  getStatColor,
  isFavorite,
  toggleFavorite 
} from '../utils/helpers';
import { 
  fetchPokemonSpecies, 
  fetchEvolutionChain, 
  parseEvolutionChain,
  getFlavorText,
  fetchPokemonDetails 
} from '../services/pokeapi';

const PokemonModal = ({ pokemon, onClose, onNavigate }) => {
  const [species, setSpecies] = useState(null);
  const [evolutions, setEvolutions] = useState([]);
  const [evolutionDetails, setEvolutionDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favorite, setFavorite] = useState(isFavorite(pokemon.id));

  useEffect(() => {
    const loadAdditionalData = async () => {
      try {
        setLoading(true);
        
        // Fetch species data
        const speciesData = await fetchPokemonSpecies(pokemon.id);
        setSpecies(speciesData);

        // Fetch evolution chain
        if (speciesData.evolution_chain) {
          const evolutionData = await fetchEvolutionChain(speciesData.evolution_chain.url);
          const evolutionList = parseEvolutionChain(evolutionData.chain);
          setEvolutions(evolutionList);

          // Fetch details for each evolution
          const evolutionDetailsPromises = evolutionList.map(evo => 
            fetchPokemonDetails(evo.id)
          );
          const details = await Promise.all(evolutionDetailsPromises);
          setEvolutionDetails(details);
        }
      } catch (error) {
        console.error('Error loading additional data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadAdditionalData();
  }, [pokemon.id]);

  const handleFavoriteClick = () => {
    toggleFavorite(pokemon.id);
    setFavorite(!favorite);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleEvolutionClick = (evo) => {
    const evolutionPokemon = evolutionDetails.find(p => p.id === evo.id);
    if (evolutionPokemon) {
      onNavigate(evolutionPokemon);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 modal-backdrop z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div 
          className="relative p-6 text-white"
          style={{ 
            background: `linear-gradient(135deg, ${TYPE_COLORS[pokemon.types[0].type.name]} 0%, ${TYPE_COLORS[pokemon.types[pokemon.types.length - 1].type.name]} 100%)`
          }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 transition-all"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            onClick={handleFavoriteClick}
            className="absolute top-4 right-16 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 transition-all"
            aria-label="Toggle favorite"
          >
            <svg
              className={`w-6 h-6 ${favorite ? 'fill-red-500' : 'fill-white'} transition-colors`}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </button>

          {/* Navigation Arrows */}
          {onNavigate && pokemon.id > 1 && (
            <button
              onClick={() => fetchPokemonDetails(pokemon.id - 1).then(onNavigate)}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 transition-all"
              aria-label="Previous Pokémon"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {onNavigate && pokemon.id < 905 && (
            <button
              onClick={() => fetchPokemonDetails(pokemon.id + 1).then(onNavigate)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-2 transition-all"
              aria-label="Next Pokémon"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          <div className="text-center">
            <div className="text-sm opacity-90 mb-2">{formatPokemonId(pokemon.id)}</div>
            <h2 className="text-4xl font-bold capitalize mb-3">{pokemon.name}</h2>
            <div className="flex gap-2 justify-center">
              {pokemon.types.map((type) => (
                <span
                  key={type.type.name}
                  className="px-4 py-2 rounded-full text-white text-sm font-semibold bg-white bg-opacity-20"
                >
                  {capitalize(type.type.name)}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Image and Basic Info */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
              <img
                src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
                alt={pokemon.name}
                className="w-64 h-64 object-contain drop-shadow-2xl"
              />
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">About</h3>
              {loading ? (
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6"></div>
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-4/6"></div>
                </div>
              ) : (
                <p className="text-gray-600 mb-4">
                  {species ? getFlavorText(species) : 'Loading description...'}
                </p>
              )}

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <div className="text-sm text-gray-500">Height</div>
                  <div className="font-bold text-gray-800">{pokemon.height / 10} m</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Weight</div>
                  <div className="font-bold text-gray-800">{pokemon.weight / 10} kg</div>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-sm text-gray-500 mb-2">Abilities</div>
                <div className="flex flex-wrap gap-2">
                  {pokemon.abilities.map((ability) => (
                    <span
                      key={ability.ability.name}
                      className="px-3 py-1 bg-gray-200 rounded-full text-sm font-medium text-gray-700 capitalize"
                    >
                      {ability.ability.name.replace('-', ' ')}
                      {ability.is_hidden && ' (Hidden)'}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mb-6">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Base Stats</h3>
            <div className="space-y-3">
              {pokemon.stats.map((stat) => {
                const percentage = getStatPercentage(stat.base_stat);
                const color = getStatColor(stat.base_stat);
                
                return (
                  <div key={stat.stat.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700 capitalize">
                        {stat.stat.name.replace('-', ' ')}
                      </span>
                      <span className="text-sm font-bold text-gray-800">
                        {stat.base_stat}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className="stat-bar h-full rounded-full transition-all duration-1000"
                        style={{ 
                          '--bar-width': `${percentage}%`,
                          width: `${percentage}%`,
                          backgroundColor: color 
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Evolution Chain */}
          {evolutions.length > 1 && (
            <div>
              <h3 className="text-xl font-bold mb-4 text-gray-800">Evolution Chain</h3>
              {loading ? (
                <div className="flex gap-4 justify-center">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-24 h-24 bg-gray-200 rounded-lg animate-pulse"></div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-4 justify-center items-center">
                  {evolutions.map((evo, index) => {
                    const evoDetail = evolutionDetails.find(p => p.id === evo.id);
                    
                    return (
                      <React.Fragment key={evo.id}>
                        <div
                          onClick={() => handleEvolutionClick(evo)}
                          className={`flex flex-col items-center cursor-pointer transform hover:scale-110 transition-transform ${
                            evo.id === pokemon.id ? 'ring-4 ring-blue-500 rounded-lg' : ''
                          }`}
                        >
                          {evoDetail && (
                            <>
                              <div className="bg-gray-100 rounded-lg p-3 mb-2">
                                <img
                                  src={evoDetail.sprites.other['official-artwork'].front_default || evoDetail.sprites.front_default}
                                  alt={evo.name}
                                  className="w-20 h-20 object-contain"
                                />
                              </div>
                              <span className="text-sm font-medium capitalize text-gray-700">
                                {evo.name}
                              </span>
                              <span className="text-xs text-gray-500">
                                {formatPokemonId(evo.id)}
                              </span>
                            </>
                          )}
                        </div>
                        {index < evolutions.length - 1 && (
                          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PokemonModal;
