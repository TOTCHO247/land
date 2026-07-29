"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./TravelAuraHero.module.css";

const NAV_LINKS = [
  { href: "#home", label: "Главная" },
  { href: "#about", label: "Обо мне" },
  { href: "#products", label: "Базы знаний" },
  { href: "#top", label: "Топ сезона" },
  { href: "#contact", label: "Контакты" },
];

export default function TravelAuraHero() {
  const photoWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduceMotion || !finePointer) return;

    const el = photoWrapRef.current;
    if (!el) return;

    let frame = 0;

    const handleMove = (event: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * 2;
        const y = (event.clientY / window.innerHeight - 0.5) * 2;
        el.style.setProperty("--parallax-x", `${x * 9}px`);
        el.style.setProperty("--parallax-y", `${y * 7}px`);
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.sky} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <nav className={styles.nav} aria-label="Основная навигация">
        <ul className={styles.navList}>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.navLink}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.content}>
        <h1 className={styles.wordmark}>
          <span className={styles.wordmarkTravel}>travel</span>
          <span className={styles.wordmarkAura}>AURA</span>
        </h1>

        <div ref={photoWrapRef} className={styles.photoWrap}>
          <div className={styles.photoHalo} aria-hidden="true" />
          <Image
            src="/images/travelaura-hero.jpg"
            alt="Девушка в солнцезащитных очках стоит на глобусе среди пролетающих самолётов — образ travelAURA"
            fill
            priority
            sizes="(max-width: 480px) 60vw, (max-width: 1200px) 40vw, 480px"
            className={styles.photo}
          />
        </div>
      </div>

      <div className={styles.clouds} aria-hidden="true">
        <div className={`${styles.cloudLayer} ${styles.cloudLayer3}`} />
        <div className={`${styles.cloudLayer} ${styles.cloudLayer2}`} />
        <div className={`${styles.cloudLayer} ${styles.cloudLayer1}`} />
        <div className={styles.cloudBase} />
      </div>
    </section>
  );
}
