import { useState, useEffect } from 'react';

const API_BASE = 'https://pokeapi.co/api/v2';

export function usePokemonList() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPokemon() {
      try {
        const res = await fetch(`${API_BASE}/pokemon?limit=150`);
        const data = await res.json();
        const enriched = data.results.map((p, idx) => ({
          ...p,
          id: idx + 1,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/pokemon/other/official-artwork/${idx + 1}.png`,
        }));
        setPokemon(enriched);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPokemon();
  }, []);

  return { pokemon, loading, error };
}

export async function fetchPokemonEncounters(pokemonId) {
  const res = await fetch(`${API_BASE}/pokemon/${pokemonId}/encounters`);
  return res.json();
}
