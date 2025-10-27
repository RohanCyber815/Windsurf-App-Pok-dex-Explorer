# ⚡ Pokédex Explorer

A comprehensive, production-ready Pokédex application built with React and PokéAPI. Browse, search, and explore all Pokémon with a beautiful, responsive interface.

## ✨ Features

- **Complete Pokédex**: Browse all Pokémon from Generation I to VIII (905 Pokémon)
- **Real-time Search**: Search by name or Pokédex number
- **Advanced Filters**: Filter by type and generation
- **Sorting Options**: Sort by Pokédex number or name (A-Z or Z-A)
- **Detailed View**: Click any Pokémon to see:
  - High-quality official artwork
  - Animated stat bars (HP, Attack, Defense, Speed, etc.)
  - Abilities and hidden abilities
  - Height and weight
  - Flavor text descriptions
  - Complete evolution chains with images
  - Navigation arrows to browse between Pokémon
- **Favorites System**: Save your favorite Pokémon with localStorage persistence
- **Infinite Scroll**: Automatically loads more Pokémon as you scroll
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Loading States**: Beautiful skeleton screens while data loads
- **Error Handling**: Graceful error messages and retry options
- **Performance**: Caching system for API responses

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pokédex
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## 🏗️ Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

## 🌐 Deploy to Netlify

This project is configured for easy deployment to Netlify:

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Netlify will automatically detect the build settings from `netlify.toml`
4. Your site will be live!

Alternatively, use the Netlify CLI:

```bash
npm install -g netlify-cli
netlify deploy --prod
```

## 🛠️ Tech Stack

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **PokéAPI**: Free RESTful Pokémon API (no API key required)

## 📱 Features in Detail

### Search & Filter
- Search by Pokémon name or number
- Filter by any Pokémon type (Fire, Water, Grass, etc.)
- Filter by generation (I-VIII)
- Sort by Pokédex number or alphabetically
- View only your favorite Pokémon

### Pokémon Cards
- Official artwork sprites
- Type badges with official colors
- Quick stats preview (HP, ATK, DEF)
- Heart icon to add/remove favorites
- Smooth hover animations

### Detail Modal
- Large official artwork
- Complete stats with animated progress bars
- All abilities (including hidden)
- Physical characteristics (height, weight)
- Pokédex descriptions
- Evolution chain with clickable images
- Navigation arrows to browse adjacent Pokémon

### Performance
- Lazy loading of images
- API response caching
- Debounced search input
- Infinite scroll pagination (20 per page)
- Optimized re-renders

## 🎨 Color Scheme

The app uses official Pokémon type colors:
- Fire: #F08030
- Water: #6890F0
- Grass: #78C850
- Electric: #F8D030
- And 14 more types!

## 📄 License

MIT License - feel free to use this project for learning or personal use.

## 🙏 Acknowledgments

- [PokéAPI](https://pokeapi.co/) for the comprehensive Pokémon data
- The Pokémon Company for the amazing franchise
- All contributors and users of this project

## 🐛 Known Issues

None at the moment! If you find any bugs, please open an issue.

## 🔮 Future Enhancements

- Pokémon comparison tool
- Team builder
- Move details and learn sets
- Shiny variants
- Regional forms
- Battle simulator

---

Made with ❤️ by Pokémon fans, for Pokémon fans
