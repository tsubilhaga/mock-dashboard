import { useState } from 'react';
import { usePokemonList } from '../hooks/usePokemon';
import TypeStats from './TypeStats';
import TopStats from './TopStats';
import PokemonDetail from './PokemonDetail';
import styles from './PokemonGrid.module.css';

export default function PokemonGrid() {
  const { pokemon, types, topStats, loading, error } = usePokemonList();
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');

  if (loading) return <div className={styles.message}>Loading pokémon...</div>;
  if (error) return <div className={styles.error}>Error: {error}</div>;

  const filtered = pokemon.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.container}>
      {!loading && <TypeStats types={types} />}
      {!loading && <TopStats topStats={topStats} />}
      <input
        type="text"
        placeholder="Search pokémon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={styles.search}
      />
      <div className={styles.grid}>
        {filtered.map((p) => (
          <button
            key={p.name}
            onClick={() => setSelected(p)}
            className={styles.card}
          >
            <img src={p.image} alt={p.name} className={styles.image} />
            <div className={styles.name}>{p.name}</div>
          </button>
        ))}
      </div>
      {selected && (
        <PokemonDetail pokemon={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
