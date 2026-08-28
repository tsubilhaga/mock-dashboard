import { useState, useEffect } from 'react';

const API_BASE = 'https://pokeapi.co/api/v2';

export function usePokemonList() {
  const [pokemon, setPokemon] = useState([]);
  const [types, setTypes] = useState({});
  const [topStats, setTopStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPokemon() {
      try {
        const res = await fetch(`${API_BASE}/pokemon?limit=150`);
        const data = await res.json();

        const pokemonDetails = await Promise.all(
          data.results.map(p => fetch(`${API_BASE}/pokemon/${p.name}`).then(r => r.json()))
        );

        const typeCounts = {};
        const topStatsMap = {
          hp: { pokemon: null, value: 0 },
          attack: { pokemon: null, value: 0 },
          defense: { pokemon: null, value: 0 },
          'special-attack': { pokemon: null, value: 0 },
          'special-defense': { pokemon: null, value: 0 },
          speed: { pokemon: null, value: 0 },
        };

        const enriched = pokemonDetails.map(p => {
          const image = p.sprites?.other?.['official-artwork']?.front_default || p.sprites?.front_default;
          const primaryType = p.types[0]?.type?.name || 'unknown';

          typeCounts[primaryType] = (typeCounts[primaryType] || 0) + 1;

          // Track top stats
          p.stats.forEach(stat => {
            const statName = stat.stat.name;
            if (topStatsMap[statName] && stat.base_stat > topStatsMap[statName].value) {
              topStatsMap[statName] = {
                pokemon: { id: p.id, name: p.name, image },
                value: stat.base_stat,
              };
            }
          });

          return {
            id: p.id,
            name: p.name,
            image,
            type: primaryType,
          };
        });

        setPokemon(enriched);
        setTypes(typeCounts);
        setTopStats(topStatsMap);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPokemon();
  }, []);

  return { pokemon, types, topStats, loading, error };
}

export async function fetchPokemonEncounters(pokemonId) {
  const res = await fetch(`${API_BASE}/pokemon/${pokemonId}/encounters`);
  return res.json();
}
