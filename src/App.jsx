import PokemonGrid from './components/PokemonGrid';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Pokémon Location Finder</h1>
        <p>Click a Pokémon to see where it spawns</p>
      </header>
      <main>
        <PokemonGrid />
      </main>
    </div>
  );
}
