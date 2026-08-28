# Pokémon Location Dashboard
 
A React dashboard that visualizes Pokémon data from the PokéAPI, showing spawn locations, type distributions, and peak stats.

## Features

- **Pokémon Grid**: Browse all 150 Pokémon with official artwork images
- **Spawn Locations**: Click any Pokémon to see where it spawns across different regions
- **Type Distribution**: View type distribution across all Pokémon in a bar chart
- **Peak Stats**: See which Pokémon has the highest HP, Attack, Defense, Speed, and more
- **Pokémon Stats**: View individual stats (HP, ATK, DEF, SP.ATK, SP.DEF, SPD) for each Pokémon
- **Search**: Filter Pokémon by name

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **PokéAPI** - Free Pokémon data API
- **CSS Modules** - Component-scoped styling
- **GitHub Pages** - Hosting

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/tsubilhaga/mock-dashboard.git
cd mock-dashboard
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

Production build is in the `dist/` directory.

## Deployment

This project is configured for GitHub Pages deployment via GitHub Actions.

When you push to `main`, the workflow automatically:
1. Installs dependencies
2. Builds the project
3. Deploys to GitHub Pages

Live site: https://tsubilhaga.github.io/mock-dashboard

## Data Source

All Pokémon data comes from the [PokéAPI](https://pokeapi.co/) - a free, open-source Pokémon REST API.

## Project Structure

```
src/
├── components/
│   ├── PokemonGrid.jsx       # Main Pokémon grid view
│   ├── PokemonDetail.jsx     # Modal showing Pokémon details
│   ├── PokemonStats.jsx      # Stats display component
│   ├── TypeStats.jsx         # Type distribution chart
│   ├── TopStats.jsx          # Peak stats cards
│   └── *.module.css          # Component styles
├── hooks/
│   └── usePokemon.js         # Data fetching hooks
├── App.jsx                   # Root component
└── main.jsx                  # Entry point
```

## API Endpoints Used

- `/pokemon` - Fetch Pokémon list
- `/pokemon/{id}` - Fetch individual Pokémon details and stats
- `/pokemon/{id}/encounters` - Fetch spawn locations

## License

This project is open source and available under the MIT License.
