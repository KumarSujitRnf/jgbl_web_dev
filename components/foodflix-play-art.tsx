import Image from 'next/image';
import styles from './foodflix-play-art.module.css';

const caravan = [
  { file: 'liwei', name: 'Li Wei, lead merchant' },
  { file: 'rostam', name: 'Rostam, caravan master' },
  { file: 'kael', name: 'Kael, guard captain' },
  { file: 'anya', name: 'Anya, scribe' },
];

export function FoodflixPlayArt() {
  return (
    <div className={styles.art}>
      <Image src="/forgotten-feasts/terrain-relief.jpg" alt="" fill sizes="(min-width: 1024px) 624px, 100vw" className={styles.terrain} />
      <div className={styles.shade} />
      <div className={styles.title}>
        <span className={styles.eyebrow}>FoodFlix Play presents</span>
        <span className={styles.name}>Forgotten<br />Feasts</span>
        <span className={styles.subtitle}>The Game</span>
        <span className={styles.caption}>One caravan. Your choices.</span>
      </div>
      <div className={styles.caravan}>
        {caravan.map(character => (
          <div key={character.file} className={styles.portrait}>
            <Image src={`/forgotten-feasts/characters/${character.file}.jpg`} alt={character.name} fill sizes="120px" />
          </div>
        ))}
      </div>
      <div className={styles.route}>Silk Road · Spring 1336 · 22 waypoints</div>
    </div>
  );
}
