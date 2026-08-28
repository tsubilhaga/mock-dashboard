import LocationList from './components/LocationList';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Pokémon Location Finder</h1>
        <p>Explore where Pokémon spawn across different regions</p>
      </header>
      <main>
        <LocationList />
      </main>
    </div>
  );
}
