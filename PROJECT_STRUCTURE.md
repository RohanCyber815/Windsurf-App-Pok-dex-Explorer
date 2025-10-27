# 📁 Project Structure

```
Pokédex/
├── 📄 index.html                    # Entry HTML file
├── 📄 package.json                  # Dependencies and scripts
├── 📄 vite.config.js                # Vite configuration
├── 📄 tailwind.config.js            # Tailwind CSS config with type colors
├── 📄 postcss.config.js             # PostCSS configuration
├── 📄 netlify.toml                  # Netlify deployment config
├── 📄 .gitignore                    # Git ignore rules
├── 📄 README.md                     # Main documentation
├── 📄 FEATURES.md                   # Complete feature list
├── 📄 DEPLOYMENT.md                 # Deployment guide
│
├── 📁 src/
│   ├── 📄 main.jsx                  # React entry point
│   ├── 📄 App.jsx                   # Main app component
│   ├── 📄 index.css                 # Global styles + Tailwind
│   │
│   ├── 📁 components/
│   │   ├── 📄 PokemonCard.jsx       # Individual Pokémon card
│   │   ├── 📄 PokemonCardSkeleton.jsx  # Loading skeleton
│   │   ├── 📄 PokemonModal.jsx      # Detailed modal view
│   │   ├── 📄 SearchBar.jsx         # Search input component
│   │   └── 📄 Filters.jsx           # Filter controls
│   │
│   ├── 📁 services/
│   │   └── 📄 pokeapi.js            # API service layer
│   │
│   └── 📁 utils/
│       ├── 📄 constants.js          # Type colors, generations, etc.
│       └── 📄 helpers.js            # Helper functions
│
├── 📁 dist/                         # Production build output
│   ├── index.html
│   └── assets/
│       ├── index-[hash].css
│       └── index-[hash].js
│
└── 📁 node_modules/                 # Dependencies (211 packages)
```

## 📋 File Descriptions

### Root Configuration Files

- **index.html**: Main HTML entry point with root div
- **package.json**: Project metadata, dependencies, and npm scripts
- **vite.config.js**: Vite bundler configuration (port 3000)
- **tailwind.config.js**: Custom Tailwind theme with Pokémon type colors
- **postcss.config.js**: PostCSS plugins (Tailwind + Autoprefixer)
- **netlify.toml**: Netlify build and redirect configuration

### Source Files (`src/`)

#### Main Files
- **main.jsx**: ReactDOM render entry point
- **App.jsx**: Main application component with:
  - State management (useState, useEffect)
  - Infinite scroll logic
  - Search and filter logic
  - API data fetching
  - Modal management
- **index.css**: Global styles, Tailwind directives, custom animations

#### Components (`src/components/`)
- **PokemonCard.jsx**: Card component displaying:
  - Pokémon sprite
  - Name and ID
  - Type badges
  - Quick stats
  - Favorite button
  
- **PokemonCardSkeleton.jsx**: Loading placeholder with shimmer animation

- **PokemonModal.jsx**: Detailed view modal with:
  - Large artwork
  - Full stats with animated bars
  - Abilities
  - Evolution chain
  - Navigation arrows
  - Flavor text
  
- **SearchBar.jsx**: Search input with icon

- **Filters.jsx**: Filter controls for:
  - Type selection
  - Generation selection
  - Sort options
  - Favorites toggle

#### Services (`src/services/`)
- **pokeapi.js**: API service layer with:
  - Fetch functions for Pokémon data
  - Caching mechanism
  - Helper functions for parsing
  - Evolution chain parsing
  - Generation ranges

#### Utils (`src/utils/`)
- **constants.js**: 
  - TYPE_COLORS object (18 types)
  - GENERATIONS array
  - SORT_OPTIONS array
  - Configuration constants

- **helpers.js**:
  - Format functions (ID, names)
  - Stat calculations
  - localStorage functions (favorites)
  - Debounce function
  - Generation detection

## 🔄 Data Flow

```
User Interaction
      ↓
   App.jsx (State Management)
      ↓
   pokeapi.js (API Calls)
      ↓
   PokéAPI (External API)
      ↓
   Cache (In-Memory)
      ↓
   Components (Display)
```

## 🎨 Component Hierarchy

```
App
├── Header
│   └── SearchBar
├── Filters
│   ├── Type Dropdown
│   ├── Generation Dropdown
│   ├── Sort Dropdown
│   └── Favorites Toggle
├── Main Content
│   ├── PokemonCard (×20+)
│   │   └── Favorite Button
│   └── PokemonCardSkeleton (loading)
└── PokemonModal (conditional)
    ├── Header (with navigation)
    ├── Image & Info
    ├── Stats Section
    └── Evolution Chain
```

## 📦 Dependencies

### Production
- **react**: ^18.2.0 - UI library
- **react-dom**: ^18.2.0 - React DOM renderer

### Development
- **vite**: ^5.0.8 - Build tool
- **@vitejs/plugin-react**: ^4.2.1 - React plugin for Vite
- **tailwindcss**: ^3.4.0 - CSS framework
- **autoprefixer**: ^10.4.16 - CSS vendor prefixing
- **postcss**: ^8.4.32 - CSS processing

## 🚀 Build Process

1. **Development**: `npm run dev`
   - Vite dev server starts on port 3000
   - Hot module replacement (HMR)
   - Fast refresh for React

2. **Production**: `npm run build`
   - Vite builds optimized bundle
   - Output to `dist/` directory
   - Minification and tree-shaking
   - Asset optimization

3. **Preview**: `npm run preview`
   - Preview production build locally
   - Tests build before deployment

## 📊 Bundle Analysis

**Production Build Output:**
- HTML: 0.55 kB (0.39 kB gzipped)
- CSS: 17.77 kB (4.22 kB gzipped)
- JavaScript: 162.61 kB (51.66 kB gzipped)
- **Total**: ~180 kB (~56 kB gzipped)

## 🎯 Key Features by File

| Feature | Primary File | Supporting Files |
|---------|-------------|------------------|
| Pokémon Grid | App.jsx | PokemonCard.jsx |
| Search | App.jsx | SearchBar.jsx, helpers.js |
| Filters | App.jsx | Filters.jsx |
| Favorites | helpers.js | PokemonCard.jsx, PokemonModal.jsx |
| Detail View | PokemonModal.jsx | pokeapi.js |
| Infinite Scroll | App.jsx | - |
| Type Colors | constants.js | All components |
| API Calls | pokeapi.js | App.jsx, PokemonModal.jsx |
| Animations | index.css | tailwind.config.js |

## 🔧 Configuration Details

### Vite Config
- React plugin enabled
- Dev server on port 3000
- Fast refresh enabled

### Tailwind Config
- Custom type colors (18 types)
- Custom animations (fade-in, slide-up, pulse-slow)
- Extended color palette
- Responsive breakpoints

### Netlify Config
- Build command: `npm run build`
- Publish directory: `dist`
- SPA redirect rules

---

**Total Lines of Code**: ~2,500 lines
**Total Files**: 20+ files
**Build Time**: ~18 seconds
**Load Time**: <2 seconds (first load)
