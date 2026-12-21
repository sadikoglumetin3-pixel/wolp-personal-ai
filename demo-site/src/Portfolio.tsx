import { useEffect, useId, useState } from "react";

type Project = {
  index: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  accent: string;
};

const navigation = [
  { label: "Projeler", href: "#projeler" },
  { label: "Hakkımda", href: "#hakkimda" },
  { label: "Deneyim", href: "#deneyim" },
  { label: "İletişim", href: "#iletisim" },
];

const projects: Project[] = [
  {
    index: "01",
    title: "Nova Finance",
    category: "Fintech ürün deneyimi",
    description:
      "Karmaşık finansal verileri anlaşılır içgörülere dönüştüren, erişilebilir ve gerçek zamanlı bir yatırım paneli.",
    technologies: ["Product Design", "React", "Data Viz"],
    accent: "violet",
  },
  {
    index: "02",
    title: "Arka Studio",
    category: "Dijital marka sistemi",
    description:
      "Bağımsız bir mimarlık stüdyosu için güçlü tipografi, akıcı geçişler ve modüler içerik sistemiyle hazırlanan dijital kimlik.",
    technologies: ["Art Direction", "Motion", "WebGL"],
    accent: "orange",
  },
  {
    index: "03",
    title: "Pulse Health",
    category: "Mobil sağlık platformu",
    description:
      "Günlük sağlık verilerini güvenli, sakin ve eyleme dönük bir deneyimde bir araya getiren mobil ürün ailesi.",
    technologies: ["UX Research", "Design System", "Mobile"],
    accent: "cyan",
  },
];

const experience = [
  { period: "2023 — Bugün", role: "Lead Product Designer", company: "Northstar Labs" },
  { period: "2020 — 2023", role: "Senior Product Designer", company: "Monocle Digital" },
  { period: "2018 — 2020", role: "Creative Developer", company: "Freelance" },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="portfolio-shell">
      <a className="portfolio-skip-link" href="#portfolio-main">
        Ana içeriğe geç
      </a>

      <header className="portfolio-header">
        <div className="portfolio-container portfolio-header-inner">
          <a className="portfolio-logo" href="#baslangic" aria-label="Deniz Kaya ana sayfa">
            DK<span>.</span>
          </a>

          <button
            className="portfolio-menu-button"
            type="button"
            aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>

          <nav
            className={`portfolio-navigation ${menuOpen ? "is-open" : ""}`}
            id={menuId}
            aria-label="Portföy menüsü"
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="portfolio-main">
        <section className="portfolio-hero" id="baslangic" aria-labelledby="portfolio-title">
          <div className="portfolio-orb portfolio-orb-one" aria-hidden="true" />
          <div className="portfolio-orb portfolio-orb-two" aria-hidden="true" />
          <div className="portfolio-container portfolio-hero-inner">
            <p className="portfolio-kicker portfolio-reveal">
              <span aria-hidden="true" /> İstanbul merkezli · Dünyaya açık
            </p>
            <h1
              id="portfolio-title"
              className="portfolio-reveal portfolio-delay-one"
              aria-label="Dijital ürünleri insanlar için tasarlıyorum."
            >
              Dijital ürünleri<br />
              <em>insanlar için</em> tasarlıyorum.
            </h1>
            <div className="portfolio-hero-footer portfolio-reveal portfolio-delay-two">
              <p>
                Strateji, tasarım ve kodu bir araya getirerek sade, güçlü ve akılda kalan dijital deneyimler üretiyorum.
              </p>
              <a className="portfolio-circle-link" href="#projeler" aria-label="Seçili projelere git">
                <span>Keşfet</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        <section className="portfolio-section" id="projeler" aria-labelledby="projects-title">
          <div className="portfolio-container">
            <div className="portfolio-section-heading">
              <p className="portfolio-label">01 / Seçili işler</p>
              <h2 id="projects-title">Fikirden ürüne.</h2>
            </div>

            <div className="portfolio-project-list">
              {projects.map((project) => (
                <article className="portfolio-project" key={project.title}>
                  <div className={`portfolio-project-visual ${project.accent}`} aria-hidden="true">
                    <span>{project.index}</span>
                    <div className="portfolio-window">
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                  <div className="portfolio-project-copy">
                    <p>{project.category}</p>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <ul aria-label={`${project.title} uzmanlıkları`}>
                      {project.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                    <a href="#iletisim">
                      Proje detaylarını konuşalım <Arrow />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-section portfolio-about" id="hakkimda" aria-labelledby="about-title">
          <div className="portfolio-container portfolio-about-grid">
            <p className="portfolio-label">02 / Hakkımda</p>
            <div>
              <h2 id="about-title">
                İyi tasarımın sessizce <em>işini yaptığına</em> inanıyorum.
              </h2>
              <div className="portfolio-about-copy">
                <p>
                  Sekiz yılı aşkın süredir teknoloji ekipleriyle dijital ürünler geliştiriyorum. Kullanıcı ihtiyacını, iş hedeflerini ve teknik gerçekleri aynı masada buluşturuyorum.
                </p>
                <p>
                  Tasarım sistemlerinden etkileşim prototiplerine, ürün stratejisinden frontend geliştirmeye kadar uçtan uca üretmeyi seviyorum.
                </p>
              </div>
              <ul className="portfolio-skills" aria-label="Uzmanlık alanları">
                <li>Ürün stratejisi</li>
                <li>UX / UI tasarımı</li>
                <li>Tasarım sistemleri</li>
                <li>Creative development</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="portfolio-section portfolio-experience" id="deneyim" aria-labelledby="experience-title">
          <div className="portfolio-container">
            <div className="portfolio-section-heading compact">
              <p className="portfolio-label">03 / Deneyim</p>
              <h2 id="experience-title">Birlikte ürettiklerim.</h2>
            </div>
            <ol className="portfolio-timeline">
              {experience.map((item) => (
                <li key={`${item.company}-${item.role}`}>
                  <span>{item.period}</span>
                  <strong>{item.role}</strong>
                  <span>{item.company}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="portfolio-contact" id="iletisim" aria-labelledby="contact-title">
          <div className="portfolio-container portfolio-contact-inner">
            <p className="portfolio-label">04 / İletişim</p>
            <h2 id="contact-title">Bir fikrin mi var?<br />Birlikte büyütelim.</h2>
            <a className="portfolio-email" href="mailto:merhaba@denizkaya.dev">
              merhaba@denizkaya.dev <Arrow />
            </a>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <div className="portfolio-container portfolio-footer-inner">
          <p>© 2026 Deniz Kaya</p>
          <div aria-label="Sosyal bağlantılar">
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
          </div>
          <a href="#baslangic">Başa dön ↑</a>
        </div>
      </footer>
    </div>
  );
}
