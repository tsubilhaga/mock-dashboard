import { useState } from 'react';
import { useLocations } from '../hooks/usePokemon';
import LocationDetail from './LocationDetail';
import styles from './LocationList.module.css';

export default function LocationList() {
  const { locations, loading, error } = useLocations();
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');

  if (loading) return <div className={styles.message}>Loading locations...</div>;
  if (error) return <div className={styles.error}>Error: {error}</div>;

  const filtered = locations.filter(loc =>
    loc.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <input
        type="text"
        placeholder="Search locations..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={styles.search}
      />
      <div className={styles.grid}>
        {filtered.map((location) => (
          <button
            key={location.name}
            onClick={() => setSelected(location)}
            className={styles.card}
          >
            <div className={styles.name}>{location.name}</div>
          </button>
        ))}
      </div>
      {selected && (
        <LocationDetail location={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
