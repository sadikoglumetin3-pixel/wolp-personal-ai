import { useEffect, useId, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  CheckCircle,
  CirclesThreePlus,
  CloudCheck,
  Code,
  FolderOpen,
  List,
  LockKey,
  Robot,
  ShieldCheck,
  Sparkle,
  X,
} from "@phosphor-icons/react";
import { features, navigation, securityItems, workflow } from "../src/content";
import type { FeatureIcon } from "../src/types";

function Brand() {
  return (
    <a className="brand" href="#baslangic" aria-label="Wolp ana sayfa">
      <span className="brand-mark" aria-hidden="true">W</span>
      <span>WOLP</span>
    </a>
  );
}

function FeatureSymbol({ icon }: { icon: FeatureIcon }) {
  if (icon === "workspace") return <CirclesThreePlus size={27} weight="duotone" />;
  if (icon === "automation") return <Robot size={27} weight="duotone" />;
  return <ShieldCheck size={27} weight="duotone" />;
}

function ProductPreview() {
  return (
    <div className="product-preview" id="demo" aria-label="Wolp ürün ekranı önizlemesi">
      <div className="preview-topbar">
        <div className="preview-brand"><span>W</span> WOLP</div>
        <span className="cloud-state"><i /> Buluta bağlı</span>
      </div>

      <div className="preview-layout">
        <nav className="preview-sidebar" aria-label="Ürün önizleme menüsü">
          <span className="active"><Sparkle size={17} /> Genel bakış</span>
          <span><CheckCircle size={17} /> Görevler</span>
          <span><FolderOpen size={17} /> Projeler</span>
        </nav>

        <div className="preview-content">
          <header className="preview-heading">
            <div>
              <small>GÜNAYDIN, METİN</small>
              <h2>Bugünün odağı</h2>
            </div>
            <span className="preview-avatar">M</span>
          </header>

          <article className="focus-card">
            <div className="focus-card-top">
              <span className="focus-icon"><Code size={22} /></span>
              <span className="status-pill"><i /> Çalışıyor</span>
            </div>
            <p className="focus-label">CODING AGENT</p>
            <h3>Mobil deneyimi iyileştir</h3>
            <p>Coding Agent bileşenleri inceliyor ve test planını hazırlıyor.</p>
            <div className="progress-copy"><span>İlerleme</span><strong>%68</strong></div>
            <div className="progress-bar"><span /></div>
          </article>

          <div className="preview-stats">
            <div><span className="stat-icon success"><Check size={16} weight="bold" /></span><span><strong>12 görev</strong><small>Bu hafta tamamlandı</small></span></div>
            <div><span className="stat-icon approval"><Bell size={16} /></span><span><strong>2 onay</strong><small>Yanıtını bekliyor</small></span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WolpApp() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigationId = useId();

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#ana-icerik">Ana içeriğe geç</a>

      <header className="site-header">
        <div className="container header-inner">
          <Brand />

          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={menuOpen}
            aria-controls={navigationId}
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? <X size={23} /> : <List size={23} />}
          </button>

          <nav
            className={`site-navigation ${menuOpen ? "is-open" : ""}`}
            id={navigationId}
            aria-label="Ana menü"
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
            ))}
            <a className="nav-action" href="#demo" onClick={closeMenu}>
              Demoyu keşfet <ArrowUpRight size={17} />
            </a>
          </nav>
        </div>
      </header>

      <main id="ana-icerik">
        <section className="hero" id="baslangic" aria-labelledby="hero-title">
          <div className="hero-orbit" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span /> KİŞİSEL AI YÖNETİM MERKEZİ</p>
              <h1 id="hero-title">İşlerin sen dinlenirken de <em>akışta kalsın.</em></h1>
              <p className="hero-intro">
                Wolp; projelerini ve günlük işlerini anlayan, planlayan ve takip eden kişisel AI çalışma alanın. Daha az takip et, daha çok ilerle.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#demo">
                  Ürün ekranını incele <ArrowUpRight size={19} />
                </a>
                <a className="text-link" href="#nasil-calisir">
                  Nasıl çalıştığını gör <ArrowRight size={18} />
                </a>
              </div>
              <ul className="trust-list" aria-label="Wolp güvenceleri">
                <li><CheckCircle size={18} weight="fill" /> Kritik işlemlerde onay</li>
                <li><CloudCheck size={18} weight="fill" /> Her cihazdan güvenli erişim</li>
              </ul>
            </div>

            <ProductPreview />
          </div>
        </section>

        <section className="section features-section" id="ozellikler" aria-labelledby="features-title">
          <div className="container">
            <header className="section-heading">
              <div>
                <p className="eyebrow"><span /> DAHA SAKİN BİR İŞ AKIŞI</p>
                <h2 id="features-title">Karmaşayı azalt.<br />Önemli olana odaklan.</h2>
              </div>
              <p>
                Wolp yalnızca yanıt üretmez. İşin bağlamını korur, sonraki adımları görünür kılar ve karar anlarında seni sürece dahil eder.
              </p>
            </header>

            <div className="feature-grid">
              {features.map((feature) => (
                <article className="feature-card" key={feature.number}>
                  <div className="feature-card-top">
                    <span className="feature-icon"><FeatureSymbol icon={feature.icon} /></span>
                    <span className="feature-number">{feature.number}</span>
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section workflow-section" id="nasil-calisir" aria-labelledby="workflow-title">
          <div className="container workflow-grid">
            <div className="workflow-copy">
              <p className="eyebrow eyebrow-light"><span /> BASİT VE ŞEFFAF</p>
              <h2 id="workflow-title">Bir hedef söyle.<br />Wolp akışı kursun.</h2>
              <p>
                Her adımı görebilir, yönünü değiştirebilir veya süreci durdurabilirsin. Otomasyon hız kazandırır; son söz daima sende kalır.
              </p>
            </div>

            <ol className="workflow-list">
              {workflow.map((step, index) => (
                <li key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div><h3>{step.title}</h3><p>{step.description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section security-section" id="guvenlik" aria-labelledby="security-title">
          <div className="container security-card">
            <div className="security-mark" aria-hidden="true"><LockKey size={30} weight="duotone" /></div>
            <div className="security-copy">
              <p className="eyebrow"><span /> GÜVENLİ KONTROL</p>
              <h2 id="security-title">Kritik kararlar otomatikleşmez.</h2>
              <p>
                Yayınlama, ödeme veya kalıcı değişiklik gibi önemli işlemler açık onayın olmadan uygulanmaz. Wolp ne yaptığını ve neden yaptığını görünür tutar.
              </p>
            </div>
            <ul>
              {securityItems.map((item) => (
                <li key={item.number}><span>{item.number}</span>{item.label}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="cta-section" aria-labelledby="cta-title">
          <div className="container cta-inner">
            <div>
              <p className="eyebrow"><span /> WOLP PERSONAL AI</p>
              <h2 id="cta-title">Daha az takip et.<br />Daha çok ilerle.</h2>
            </div>
            <a className="button button-primary" href="#demo">
              Örnek alanı keşfet <ArrowUpRight size={19} />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <Brand />
          <p>Projelerin ve günlük işlerin için kişisel AI yönetim merkezi.</p>
          <a href="#baslangic">Başa dön <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </div>
  );
}
