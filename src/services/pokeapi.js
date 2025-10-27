const BASE_URL = 'https://pokeapi.co/api/v2';

// Cache for API responses
const cache = new Map();

const fetchWithCache = async (url) => {
  if (cache.has(url)) {
    return cache.get(url);
  }
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  const data = await response.json();
  cache.set(url, data);
  return data;
};

export const fetchPokemonList = async (limit = 20, offset = 0) => {
  const data = await fetchWithCache(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  return data;
};

export const fetchPokemonDetails = async (nameOrId) => {
  const data = await fetchWithCache(`${BASE_URL}/pokemon/${nameOrId}`);
  return data;
};

export const fetchPokemonSpecies = async (id) => {
  const data = await fetchWithCache(`${BASE_URL}/pokemon-species/${id}`);
  return data;
};

export const fetchEvolutionChain = async (url) => {
  const data = await fetchWithCache(url);
  return data;
};

export const fetchAllTypes = async () => {
  const data = await fetchWithCache(`${BASE_URL}/type`);
  return data.results.filter(type => 
    !['unknown', 'shadow'].includes(type.name)
  );
};

export const fetchPokemonByType = async (type) => {
  const data = await fetchWithCache(`${BASE_URL}/type/${type}`);
  return data.pokemon.map(p => p.pokemon);
};

export const fetchGeneration = async (genNumber) => {
  const data = await fetchWithCache(`${BASE_URL}/generation/${genNumber}`);
  return data;
};

// Helper to get generation ranges
export const getGenerationRange = (gen) => {
  const ranges = {
    1: { start: 1, end: 151 },
    2: { start: 152, end: 251 },
    3: { start: 252, end: 386 },
    4: { start: 387, end: 493 },
    5: { start: 494, end: 649 },
    6: { start: 650, end: 721 },
    7: { start: 722, end: 809 },
    8: { start: 810, end: 905 },
  };
  return ranges[gen] || { start: 1, end: 151 };
};

// Extract Pokemon ID from URL
export const getPokemonIdFromUrl = (url) => {
  const matches = url.match(/\/pokemon\/(\d+)\//);
  return matches ? parseInt(matches[1]) : null;
};

// Parse evolution chain
export const parseEvolutionChain = (chain) => {
  const evolutions = [];
  
  const traverse = (node) => {
    const id = getPokemonIdFromUrl(node.species.url);
    evolutions.push({
      name: node.species.name,
      id: id,
    });
    
    if (node.evolves_to && node.evolves_to.length > 0) {
      node.evolves_to.forEach(evolution => traverse(evolution));
    }
  };
  
  traverse(chain);
  return evolutions;
};

// Get flavor text in English
export const getFlavorText = (species) => {
  const flavorTextEntries = species.flavor_text_entries.filter(
    entry => entry.language.name === 'en'
  );
  
  if (flavorTextEntries.length > 0) {
    return flavorTextEntries[0].flavor_text.replace(/\f/g, ' ').replace(/\n/g, ' ');
  }
  
  return 'No description available.';
};
