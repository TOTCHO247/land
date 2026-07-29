import styles from "./FinalSection.module.css";

export default function FinalSection() {
  return (
    <section id="contact" className={styles.section}>
      <p className={styles.eyebrow}>travelAURA</p>
      <h2 className={styles.title}>Путешествуй без лишних вопросов</h2>
      <p className={styles.text}>
        Личные наработки из 17 стран — чтобы твоя следующая поездка началась
        без месяцев подготовки.
      </p>
      <button type="button" className={styles.cta}>
        Написать в Telegram
      </button>
    </section>
  );
}
