"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./ProductsSection.module.css";

const DISCOUNT_DURATION_MS = (2 * 60 + 38) * 60 * 1000;
const STORAGE_KEY = "travelaura_discount_deadline";

function useDiscountCountdown() {
  const [remainingMs, setRemainingMs] = useState<number | null>(null);

  useEffect(() => {
    let deadline = Number(localStorage.getItem(STORAGE_KEY));
    if (!deadline || Number.isNaN(deadline)) {
      deadline = Date.now() + DISCOUNT_DURATION_MS;
      localStorage.setItem(STORAGE_KEY, String(deadline));
    }

    const tick = () => setRemainingMs(Math.max(0, deadline - Date.now()));
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return remainingMs;
}

function formatDuration(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
}

const PRODUCTS = [
  {
    id: "product-general",
    title: "Общая база знаний",
    badge: null,
    image: null,
    groups: [
      {
        heading: null,
        items: [
          "Где выгодно брать отели / каучсерфинг (бесплатное жильё)",
          "Дешёвые / субсидированные авиабилеты",
          "Дешёвые экскурсии",
          "Как составлять сложные туры самому",
          "Где может помочь нейронка",
          "Карты / оплата",
          "Дешёвые eSIM / интернет заграницей",
          "Бронь авиабилетов для виз",
          "Международный легализованный доход: ИП Грузии (1% налога)",
        ],
      },
    ],
  },
  {
    id: "product-italy",
    title: "Италия: Рим / Флоренция / Милан / Комо / Венеция",
    badge: null,
    image: null,
    groups: [
      {
        heading: "База перед поездкой",
        items: [
          "Виза",
          "Города, обязательные для посещения",
          "Куда сходить",
          "Контакты",
          "Транспорт: такси, метро, поезда дальнего следования, автобусы",
          "Когда ехать",
          "Бюджет",
          "Готовые маршруты",
        ],
      },
      {
        heading: "Про быт на месте",
        items: [
          "Еда",
          "Язык: основные итальянские слова",
          "Лайфхаки — билеты без очередей, музейные карты, обходные пути",
          "Шоппинг и что привезти",
          "Полезные приложения",
          "Безопасность и типичные разводы туристов",
        ],
      },
    ],
  },
  {
    id: "product-japan",
    title: "Япония: Токио / Осака / Киото / Нара / Окинава",
    badge: "Скоро",
    image: "/images/about-3.jpg",
    groups: [],
  },
  {
    id: "product-thailand",
    title: "Таиланд: Бангкок / Пхукет / Панган",
    badge: "Скоро",
    image: null,
    groups: [],
  },
];

export default function ProductsSection() {
  const remainingMs = useDiscountCountdown();

  return (
    <section id="products" className={styles.section}>
      <div className={styles.intro}>
        <h2 className={styles.title}>База знаний для путешественников</h2>
        <p className={styles.subtitle}>
          Поможет вам сэкономить десятки, а то и сотни тысяч рублей и кучу
          времени в путешествиях.
        </p>

        {remainingMs !== null && remainingMs > 0 && (
          <div className={styles.discountBanner}>
            <span className={styles.discountBadge}>-50%</span>
            <span className={styles.discountText}>
              на все товары — предложение действует
            </span>
            <span className={styles.timer}>{formatDuration(remainingMs)}</span>
          </div>
        )}
      </div>

      <div className={styles.grid}>
        {PRODUCTS.map((product) => (
          <article key={product.title} id={product.id} className={styles.card}>
            <div className={styles.cardMedia}>
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="(max-width: 768px) 90vw, 45vw"
                  className={styles.cardImage}
                />
              ) : (
                <div className={styles.cardMediaPlaceholder} aria-hidden="true" />
              )}
              {product.badge && (
                <span className={styles.cardBadge}>{product.badge}</span>
              )}
            </div>

            <h3 className={styles.cardTitle}>{product.title}</h3>

            {product.groups.map((group) => (
              <div key={group.heading ?? product.title} className={styles.cardGroup}>
                {group.heading && (
                  <h4 className={styles.cardGroupHeading}>{group.heading}</h4>
                )}
                <ul className={styles.cardList}>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}

            {!product.badge && (
              <button type="button" className={styles.buyButton}>
                Получить со скидкой
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
