import { useState, useEffect } from 'react';
import { fetchPokemonEncounters } from '../hooks/usePokemon';
import styles from './PokemonDetail.module.css';

export default function PokemonDetail({ pokemon, onClose }) {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLocations() {
      try {
        const encounters = await fetchPokemonEncounters(pokemon.id);
        const locationNames = encounters
          .map(enc => enc.location_area.name)
          .filter((name, idx, arr) => arr.indexOf(name) === idx)
          .sort();
        setLocations(locationNames);
      } catch (err) {
        console.error('Failed to fetch locations:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchLocations();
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
          <p>Loading locations...</p>
        ) : locations.length > 0 ? (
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
          <p>No locations found for this Pokémon.</p>
        )}
      </div>
    </div>
  );
}
