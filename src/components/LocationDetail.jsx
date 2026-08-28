import { useState, useEffect } from 'react';
import { fetchLocationDetail, fetchPokemonDetail } from '../hooks/usePokemon';
import styles from './LocationDetail.module.css';

export default function LocationDetail({ location, onClose }) {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPokemon() {
      try {
        const detail = await fetchLocationDetail(location.url);
        const encounters = detail.areas || [];

        const pokemonSet = new Set();
        for (const area of encounters) {
          const areaDetail = await fetchLocationDetail(area.url);
          if (areaDetail.pokemon_encounters) {
            areaDetail.pokemon_encounters.forEach(enc => {
              pokemonSet.add(enc.pokemon.name);
            });
          }
        }

        const pokemonList = Array.from(pokemonSet).sort();
        setPokemon(pokemonList);
      } catch (err) {
        console.error('Failed to fetch pokemon:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon();
  }, [location]);

  return (
    <div className={styles.modal} onClick={onClose}>
      <div className={styles.content} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className={styles.close}>✕</button>
        <h2>{location.name}</h2>

        {loading ? (
          <p>Loading pokémon...</p>
        ) : pokemon.length > 0 ? (
          <>
            <p className={styles.count}>Found {pokemon.length} pokémon</p>
            <div className={styles.list}>
              {pokemon.map(name => (
                <span key={name} className={styles.tag}>
                  {name}
                </span>
              ))}
            </div>
          </>
        ) : (
          <p>No pokémon found in this location.</p>
        )}
      </div>
    </div>
  );
}
