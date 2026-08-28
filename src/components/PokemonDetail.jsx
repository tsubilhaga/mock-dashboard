import { useState, useEffect } from 'react';
import { fetchPokemonEncounters } from '../hooks/usePokemon';
import PokemonStats from './PokemonStats';
import styles from './PokemonDetail.module.css';

const API_BASE = 'https://pokeapi.co/api/v2';

export default function PokemonDetail({ pokemon, onClose }) {
  const [locations, setLocations] = useState([]);
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [encounters, pokemonData] = await Promise.all([
          fetchPokemonEncounters(pokemon.id),
          fetch(`${API_BASE}/pokemon/${pokemon.id}`).then(r => r.json()),
        ]);

        const locationNames = encounters
          .map(enc => enc.location_area.name)
          .filter((name, idx, arr) => arr.indexOf(name) === idx)
          .sort();

        setLocations(locationNames);
        setStats(pokemonData.stats || []);
      } catch (err) {
        console.error('Failed to fetch data:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [pokemon]);

  return (
    <div className={styles.modal} onClick={onClose}>
      <div className={styles.content} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className={styles.close}>✕</button>
        <div className={styles.header}>
          <img src={pokemon.image} alt={pokemon.name} className={styles.image} />
          <h2>{pokemon.name}</h2>
        </div>

        {loading ? (
          <p>Loading data...</p>
        ) : (
          <div className={styles.content2}>
            <div className={styles.section}>
              <h3>Locations</h3>
              {locations.length > 0 ? (
                <>
                  <p className={styles.count}>Found in {locations.length} location(s)</p>
                  <div className={styles.list}>
                    {locations.map(locName => (
                      <span key={locName} className={styles.tag}>
                        {locName}
                      </span>
                    ))}
                  </div>
                </>
              ) : (
                <p>No locations found.</p>
              )}
            </div>
            <PokemonStats stats={stats} />
          </div>
        )}
      </div>
    </div>
  );
}
