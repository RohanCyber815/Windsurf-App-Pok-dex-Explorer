import React, { useState, useEffect, useCallback, useRef } from 'react';
import PokemonCard from './components/PokemonCard';
import PokemonCardSkeleton from './components/PokemonCardSkeleton';
import PokemonModal from './components/PokemonModal';
import SearchBar from './components/SearchBar';
import Filters from './components/Filters';
import { 
  fetchPokemonList, 
  fetchPokemonDetails, 
  fetchPokemonByType,
  getPokemonIdFromUrl 
} from './services/pokeapi';
import { ITEMS_PER_PAGE, MAX_POKEMON } from './utils/constants';
import { debounce, getFavorites, getPokemonGeneration } from './utils/helpers';

function App() {
  const [allPokemon, setAllPokemon] = useState([]);
  const [displayedPokemon, setDisplayedPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  
  // Filters and search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedGeneration, setSelectedGeneration] = useState('');
  const [sortBy, setSortBy] = useState('id-asc');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  
  // Modal
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  
  // Refs
  const observerTarget = useRef(null);
  const isInitialLoad = useRef(true);

  // Load initial Pokemon
  useEffect(() => {
    loadInitialPokemon();
  }, []);

  const loadInitialPokemon = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await fetchPokemonList(ITEMS_PER_PAGE, 0);
      const detailsPromises = data.results.map(p => fetchPokemonDetails(p.name));
      const details = await Promise.all(detailsPromises);
      
      setAllPokemon(details);
      setDisplayedPokemon(details);
      setPage(1);
      setHasMore(data.results.length === ITEMS_PER_PAGE);
      isInitialLoad.current = false;
    } catch (err) {
      setError('Failed to load Pokémon. Please try again.');
      console.error('Error loading Pokemon:', err);
    } finally {
      setLoading(false);
    }
  };

  // Load more Pokemon (pagination)
  const loadMorePokemon = async () => {
    if (loadingMore || !hasMore || selectedType || selectedGeneration || searchQuery || showFavoritesOnly) {
      return;
    }

    try {
      setLoadingMore(true);
      
      const offset = page * ITEMS_PER_PAGE;
      if (offset >= MAX_POKEMON) {
        setHasMore(false);
        return;
      }

      const data = await fetchPokemonList(ITEMS_PER_PAGE, offset);
      const detailsPromises = data.results.map(p => fetchPokemonDetails(p.name));
      const details = await Promise.all(detailsPromises);
      
      setAllPokemon(prev => [...prev, ...details]);
      setDisplayedPokemon(prev => [...prev, ...details]);
      setPage(prev => prev + 1);
      setHasMore(details.length === ITEMS_PER_PAGE && offset + ITEMS_PER_PAGE < MAX_POKEMON);
    } catch (err) {
      console.error('Error loading more Pokemon:', err);
    } finally {
      setLoadingMore(false);
    }
  };

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !loading && !loadingMore && hasMore) {
          loadMorePokemon();
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [loading, loadingMore, hasMore, page, selectedType, selectedGeneration, searchQuery, showFavoritesOnly]);

  // Apply filters and search
  useEffect(() => {
    if (isInitialLoad.current) return;
    
    applyFilters();
  }, [searchQuery, selectedType, selectedGeneration, sortBy, showFavoritesOnly, allPokemon]);

  const applyFilters = async () => {
    let filtered = [...allPokemon];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.id.toString().includes(query)
      );
    }

    // Type filter
    if (selectedType) {
      try {
        const typeData = await fetchPokemonByType(selectedType);
        const typeIds = typeData.map(p => getPokemonIdFromUrl(p.url));
        filtered = filtered.filter(p => typeIds.includes(p.id));
      } catch (err) {
        console.error('Error filtering by type:', err);
      }
    }

    // Generation filter
    if (selectedGeneration) {
      const gen = parseInt(selectedGeneration);
      filtered = filtered.filter(p => getPokemonGeneration(p.id) === gen);
    }

    // Favorites filter
    if (showFavoritesOnly) {
      const favorites = getFavorites();
      filtered = filtered.filter(p => favorites.includes(p.id));
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'id-asc':
          return a.id - b.id;
        case 'id-desc':
          return b.id - a.id;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });

    setDisplayedPokemon(filtered);
  };

  const handleSearch = debounce((query) => {
    setSearchQuery(query);
  }, 300);

  const handlePokemonClick = (pokemon) => {
    setSelectedPokemon(pokemon);
  };

  const handleModalClose = () => {
    setSelectedPokemon(null);
  };

  const handleModalNavigate = (pokemon) => {
    setSelectedPokemon(pokemon);
  };

  const handleFavoriteToggle = () => {
    // Trigger re-filter when favorites change
    if (showFavoritesOnly) {
      applyFilters();
    }
  };

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-center mb-6">
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              ⚡ Pokédex Explorer
            </h1>
          </div>
          
          <SearchBar 
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>
      </header>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <Filters
          selectedType={selectedType}
          onTypeChange={setSelectedType}
          selectedGeneration={selectedGeneration}
          onGenerationChange={setSelectedGeneration}
          sortBy={sortBy}
          onSortChange={setSortBy}
          showFavoritesOnly={showFavoritesOnly}
          onShowFavoritesToggle={() => setShowFavoritesOnly(!showFavoritesOnly)}
        />
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            <p className="font-medium">{error}</p>
            <button 
              onClick={loadInitialPokemon}
              className="mt-2 text-sm underline hover:no-underline"
            >
              Try again
            </button>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(12)].map((_, i) => (
              <PokemonCardSkeleton key={i} />
            ))}
          </div>
        ) : displayedPokemon.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">😢</div>
            <h2 className="text-2xl font-bold text-gray-700 mb-2">No Pokémon Found</h2>
            <p className="text-gray-500">
              {showFavoritesOnly 
                ? "You haven't added any favorites yet. Click the heart icon on Pokémon cards to add them!"
                : "Try adjusting your search or filters."}
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4 text-gray-600 text-sm">
              Showing {displayedPokemon.length} Pokémon
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {displayedPokemon.map((pokemon) => (
                <PokemonCard
                  key={pokemon.id}
                  pokemon={pokemon}
                  onClick={handlePokemonClick}
                  onFavoriteToggle={handleFavoriteToggle}
                />
              ))}
            </div>

            {/* Loading more indicator */}
            {loadingMore && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
                {[...Array(4)].map((_, i) => (
                  <PokemonCardSkeleton key={i} />
                ))}
              </div>
            )}

            {/* Infinite scroll trigger */}
            {hasMore && !selectedType && !selectedGeneration && !searchQuery && !showFavoritesOnly && (
              <div ref={observerTarget} className="h-10 mt-6"></div>
            )}

            {!hasMore && !selectedType && !selectedGeneration && !searchQuery && !showFavoritesOnly && (
              <div className="text-center py-8 text-gray-500">
                You've reached the end! 🎉
              </div>
            )}
          </>
        )}
      </main>

      {/* Modal */}
      {selectedPokemon && (
        <PokemonModal
          pokemon={selectedPokemon}
          onClose={handleModalClose}
          onNavigate={handleModalNavigate}
        />
      )}
    </div>
  );
}

export default App;
