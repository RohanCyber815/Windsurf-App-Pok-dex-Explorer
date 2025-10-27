export const TYPE_COLORS = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
};

export const GENERATIONS = [
  { value: 1, label: 'Generation I (Kanto)', range: '1-151' },
  { value: 2, label: 'Generation II (Johto)', range: '152-251' },
  { value: 3, label: 'Generation III (Hoenn)', range: '252-386' },
  { value: 4, label: 'Generation IV (Sinnoh)', range: '387-493' },
  { value: 5, label: 'Generation V (Unova)', range: '494-649' },
  { value: 6, label: 'Generation VI (Kalos)', range: '650-721' },
  { value: 7, label: 'Generation VII (Alola)', range: '722-809' },
  { value: 8, label: 'Generation VIII (Galar)', range: '810-905' },
];

export const SORT_OPTIONS = [
  { value: 'id-asc', label: 'Pokédex # (Low to High)' },
  { value: 'id-desc', label: 'Pokédex # (High to Low)' },
  { value: 'name-asc', label: 'Name (A-Z)' },
  { value: 'name-desc', label: 'Name (Z-A)' },
];

export const ITEMS_PER_PAGE = 20;

export const MAX_POKEMON = 905; // Up to Gen 8
