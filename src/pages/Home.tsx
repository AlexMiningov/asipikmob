import { useEffect, useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    const handleScroll = () => {
      const nav = document.querySelector(".site-nav") as HTMLElement;
      if (nav) nav.style.boxShadow = window.scrollY > 30 ? "0 4px 24px rgba(0,0,0,0.06)" : "none";
    };
    window.addEventListener("scroll", handleScroll);
    return () => { observer.disconnect(); window.removeEventListener("scroll", handleScroll); };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button onClick={closeMenu} style={{ position: "absolute", top: "1.2rem", right: "1.5rem", background: "none", border: "none", fontSize: "2rem", color: "var(--olive-dark)", cursor: "pointer" }}>✕</button>
        {[["#philosophy", "Подход"], ["#services", "Процессы"], ["#about", "О себе"], ["#cta", "Связаться"]].map(([href, label]) => (
          <a key={href} href={href} onClick={closeMenu}>{label}</a>
        ))}
      </div>

      {/* NAV */}
      <nav className="site-nav">
        <a href="#" className="site-nav__logo">Андрей Асипик</a>
        <ul className="site-nav__links">
          {[["#philosophy", "Подход"], ["#services", "Процессы"], ["#about", "О себе"], ["#cta", "Связаться"]].map(([href, label]) => (
            <li key={href}><a href={href}>{label}</a></li>
          ))}
        </ul>
        <button className="site-nav__burger" onClick={() => setMenuOpen(true)} aria-label="Меню">
          <span /><span /><span />
        </button>
      </nav>

      {/* HERO */}
      <section id="hero" className="hero">
        <div className="hero__left">
          <div className="hero__eyebrow anim-fade-up-1">Наставник · Системное мышление</div>
          <h1 className="hero__h1 anim-fade-up-2">
            Андрей<br /><em>Асипик</em>
          </h1>
          <p className="hero__tagline anim-fade-up-3">
            Наставник по системному пониманию себя и повышению эффективности через выстраивание внутренней правды
          </p>
          <p className="hero__sub anim-fade-up-4">
            Помогаю руководителям, командам и мастерам собирать состояние, выравнивать поле и входить в силу
          </p>
          <div className="anim-fade-up-5">
            <a href="https://t.me/Andrey_akashi" target="_blank" rel="noreferrer" className="btn-olive">
              Консультация
            </a>
          </div>
        </div>
        <div className="hero__right">
          <img src="/photo.jpg" alt="Андрей Асипик" className="hero__photo anim-fade-in" />
          <div className="hero__overlay" />
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section id="philosophy" className="philosophy">
        <div className="section-label">Философия</div>
        <div className="philosophy__grid">
          <div className="reveal">
            <h2 className="philosophy__h2">Энергия — это<br /><em>капитал</em></h2>
            <p className="philosophy__p">Индивидуальная работа с человеком в точке высокой ответственности. Фокус — на восстановлении ясности и внутренней опоры, из которых решения становятся сильнее.</p>
            <p className="philosophy__p">Люди с высокой энергией создают поле, где растут сами и растут другие — люди, компании, проекты, бизнес.</p>
            <div className="philosophy__quote">
              <blockquote>«Из которого рождаются идеи, решения и стратегия»</blockquote>
            </div>
          </div>
          <div className="reveal reveal-delay-2" style={{ paddingTop: "3rem" }}>
            {[
              { label: "Авторская методика", bold: true,  num: "01" },
              { label: "работа с полем",      bold: false, num: "02" },
              { label: "Создание мастер-ключей", bold: true, num: "03" },
              { label: "настройка состояния", bold: false, num: "04" },
            ].map(({ label, bold, num }) => (
              <div key={num} className="method-item">
                {bold
                  ? <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", fontWeight: 600, color: "#fff", letterSpacing: "0.02em" }}>{label}</span>
                  : <em style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", fontWeight: 300, fontStyle: "italic", color: "rgba(255,255,255,0.4)" }}>{label}</em>
                }
                <span className="method-num">{num}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="services">
        <div className="services__header reveal">
          <div>
            <div className="section-label" style={{ marginBottom: "1rem" }}>Процессы</div>
            <h2 className="services__h2">С чем я<br /><em>работаю</em></h2>
          </div>
        </div>
        <div className="services__grid">
          {[
            { num: "01 / Диагностика", title: "Энерго-аудит компании", desc: "Диагностика состояния команды и поля бизнеса. Выявление скрытых точек напряжения и энергетических утечек.", items: ["Сборка состояния руководителя","Диагностика поля команды","Анализ микродинамики","Выявление «мест утечек»","Рекомендации по коррекции","Интеграционная сессия","Сопровождение"], delay: "" },
            { num: "02 / Навигация", title: "Навигационная сессия", desc: "Для лидеров и мастеров в неопределённости. 30-минутная встреча-диагностика — открытый вопрос как вход.", items: ["Где ты реально находишься","Какие решения создают напряжение","Что ты видишь искажённо","Точка потери опоры"], delay: "reveal-delay-1" },
            { num: "03 / Наставничество", title: "Наставничество мастеров", desc: "Выявление скрытых точек роста, блоков в построении своей работы и творческих процессов.", items: ["Check-up поля, структуры","Настройка состояния","Помощь в «слепых зонах»","Рекомендации по коррекции","Интеграционная сессия","Сопровождение"], delay: "reveal-delay-2" },
            { num: "04 / Группа", title: "Групповая работа", desc: "Лекции и воркшопы, практики на стыке древних знаний и современных исследований. Малые группы.", items: ["Формирование осознанности","Управление состоянием","Формирование поля"], delay: "reveal-delay-3" },
          ].map(({ num, title, desc, items, delay }) => (
            <div key={num} className={`service-card reveal ${delay}`}>
              <div className="service-card__bar" />
              <span className="service-card__num">{num}</span>
              <h3 className="service-card__h3">{title}</h3>
              <p className="service-card__p">{desc}</p>
              <ul className="service-card__list">
                {items.map(item => <li key={item}>{item}</li>)}
              </ul>
              <a href="#cta" className="service-card__cta">Записаться →</a>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="about">
        <div className="reveal" style={{ position: "relative" }}>
          <div className="about__photo-wrap">
            <img src="/photo.jpg" alt="Андрей Асипик" />
          </div>
          <div className="about__badge">
            <span className="about__badge-num">∞</span>
            <span className="about__badge-label">Системный<br />подход</span>
          </div>
        </div>
        <div className="about__content reveal reveal-delay-2">
          <div className="section-label">О подходе</div>
          <h2 className="about__h2">Коротко о моём<br /><em>методе</em></h2>
          <p className="about__p">Индивидуальная работа с человеком в точке высокой ответственности. Там, где от твоего состояния зависят решения, люди, результат.</p>
          <p className="about__p">Фокус — на восстановлении ясности и внутренней опоры. Из этого состояния решения становятся сильнее, а действия — точнее.</p>
          <div className="about__tags">
            {["Системное мышление","Работа с полем","Мастер-ключи","Состояние","Внутренняя правда"].map(tag => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="cta-section">
        <div className="cta-section__label reveal">Начать путь</div>
        <h2 className="cta-section__h2 reveal reveal-delay-1">Готов войти<br />в <em>силу?</em></h2>
        <p className="cta-section__p reveal reveal-delay-2">
          Первый шаг — открытый разговор.<br />Выбери формат, который тебе ближе.
        </p>
        <div className="reveal reveal-delay-3">
          <a href="https://t.me/Andrey_akashi" target="_blank" rel="noreferrer" className="btn-gold">
            Консультация
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="site-footer__name">Андрей Асипик</div>
        <a href="https://t.me/Andrey_akashi" target="_blank" rel="noreferrer" className="site-footer__tg">
          <TgIcon /> @Andrey_akashi
        </a>
      </footer>
    </>
  );
}

function TgIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.93 7.27l-1.69 7.96c-.12.56-.46.7-.93.43l-2.58-1.9-1.24 1.2c-.14.14-.26.26-.53.26l.19-2.64 4.82-4.36c.21-.19-.05-.29-.32-.1L8.41 14.5 5.87 13.7c-.56-.18-.57-.56.12-.83l8.64-3.33c.47-.17.88.11.3.73z" fill="currentColor"/>
    </svg>
  );
}
