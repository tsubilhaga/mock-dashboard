import styles from './PokemonStats.module.css';

const statNames = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'SP.ATK',
  'special-defense': 'SP.DEF',
  speed: 'SPD',
};

export default function PokemonStats({ stats }) {
  if (!stats || stats.length === 0) return null;

  const maxStat = Math.max(...stats.map(s => s.base_stat));
  const sortedStats = stats.sort((a, b) => b.base_stat - a.base_stat);

  return (
    <div className={styles.container}>
      <h3>Stats</h3>
      <div className={styles.statsList}>
        {sortedStats.map(stat => {
          const isMax = stat.base_stat === maxStat;
          return (
            <div
              key={stat.stat.name}
              className={`${styles.statRow} ${isMax ? styles.highest : ''}`}
            >
              <span className={styles.label}>{statNames[stat.stat.name]}</span>
              <div className={styles.barContainer}>
                <div
                  className={styles.bar}
                  style={{
                    width: `${(stat.base_stat / 150) * 100}%`,
                    backgroundColor: isMax ? '#FFD700' : '#667eea',
                  }}
                />
              </div>
              <span className={styles.value}>{stat.base_stat}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
