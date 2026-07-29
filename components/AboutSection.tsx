import Image from "next/image";
import styles from "./AboutSection.module.css";

const PHOTOS = [
  { src: "/images/about-1.png", alt: "В вечерней поездке у набережной с видом на ночной город" },
  { src: "/images/about-2.jpg", alt: "На краю кратера вулкана с бирюзовым озером" },
  { src: "/images/about-3.jpg", alt: "У миниатюрной статуи Свободы в Токио" },
  { src: "/images/about-4.jpg", alt: "На набережной на фоне вечернего небоскрёбного города" },
];

export default function AboutSection() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.text}>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>4</span>
            <span className={styles.statLabel}>года путешествий соло</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>17</span>
            <span className={styles.statLabel}>стран</span>
          </div>
        </div>
        <p className={styles.lead}>
          Составила личные наработки, с которыми тебе больше не понадобится
          изучать НИЧЕГО дополнительно в путешествии.
        </p>
      </div>

      <div className={styles.gallery}>
        {PHOTOS.map((photo) => (
          <div key={photo.src} className={styles.photoWrap}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 45vw, 22vw"
              className={styles.photo}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
