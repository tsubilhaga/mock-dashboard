import styles from './TopStats.module.css';

const statLabels = {
  hp: 'Highest HP',
  attack: 'Highest Attack',
  defense: 'Highest Defense',
  'special-attack': 'Highest Sp. Atk',
  'special-defense': 'Highest Sp. Def',
  speed: 'Highest Speed',
};

export default function TopStats({ topStats }) {
  const statOrder = ['attack', 'defense', 'hp', 'speed', 'special-attack', 'special-defense'];

  return (
    <div className={styles.container}>
      <h2>Peak Stats</h2>
      <div className={styles.grid}>
        {statOrder.map(statKey => {
          const stat = topStats[statKey];
          if (!stat?.pokemon) return null;

          return (
            <div key={statKey} className={styles.card}>
              <div className={styles.label}>{statLabels[statKey]}</div>
              <img src={stat.pokemon.image} alt={stat.pokemon.name} className={styles.image} />
              <div className={styles.name}>{stat.pokemon.name}</div>
              <div className={styles.value}>{stat.value}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
