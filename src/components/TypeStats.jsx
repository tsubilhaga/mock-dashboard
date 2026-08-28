import styles from './TypeStats.module.css';

const typeColors = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  grass: '#78C850',
  electric: '#F8D030',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
};

export default function TypeStats({ types }) {
  const sorted = Object.entries(types)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  const max = sorted[0]?.[1] || 1;

  return (
    <div className={styles.container}>
      <h2>Type Distribution</h2>
      <div className={styles.stats}>
        {sorted.map(([type, count]) => (
          <div key={type} className={styles.typeRow}>
            <span className={styles.typeLabel}>{type}</span>
            <div className={styles.barContainer}>
              <div
                className={styles.bar}
                style={{
                  width: `${(count / max) * 100}%`,
                  backgroundColor: typeColors[type] || '#999',
                }}
              />
            </div>
            <span className={styles.count}>{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
