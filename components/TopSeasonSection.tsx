import styles from "./TopSeasonSection.module.css";

const COUNTRIES = ["Италия", "Таиланд", "Япония"];

const TOP_ITEMS = [
  { rank: 1, label: "Общая база", href: "#product-general" },
  { rank: 2, label: "Италия", href: "#product-italy" },
];

export default function TopSeasonSection() {
  return (
    <section id="top" className={styles.section}>
      <div className={styles.ribbon} aria-hidden="true">
        <div className={styles.ribbonTrack}>
          {[...COUNTRIES, ...COUNTRIES, ...COUNTRIES].map((country, i) => (
            <span key={`${country}-${i}`} className={styles.ribbonItem}>
              {country}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.content}>
        <h2 className={styles.title}>
          Топ баз знаний для путешественников в этом сезоне
        </h2>

        <ol className={styles.list}>
          {TOP_ITEMS.map((item) => (
            <li key={item.rank} className={styles.listItem}>
              <a href={item.href} className={styles.listLink}>
                <span className={styles.rank}>{item.rank}</span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
