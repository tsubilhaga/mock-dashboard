import { useState, useEffect } from 'react';

const API_BASE = 'https://pokeapi.co/api/v2';

export function useLocations() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchLocations() {
      try {
        const res = await fetch(`${API_BASE}/location?limit=100`);
        const data = await res.json();
        setLocations(data.results);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchLocations();
  }, []);

  return { locations, loading, error };
}

export async function fetchLocationDetail(url) {
  const res = await fetch(url);
  return res.json();
}

export async function fetchPokemonDetail(url) {
  const res = await fetch(url);
  return res.json();
}
