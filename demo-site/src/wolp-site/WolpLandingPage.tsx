import {
  aboutContent,
  contactContent,
  footerContent,
  heroContent,
  navigation,
  products,
} from "./content";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { DesktopNav } from "./components/DesktopNav";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { MobileNav } from "./components/MobileNav";
import { ProductsSection } from "./components/ProductsSection";

function Brand() {
  return (
    <a className="wolp-brand" href="#baslangic" aria-label="Wolp Group ana sayfa">
      <span className="wolp-brand__mark" aria-hidden="true">
        W
      </span>
      <span className="wolp-brand__name">Wolp</span>
      <span className="wolp-brand__suffix">Group</span>
    </a>
  );
}

export function WolpLandingPage() {
  return (
    <div className="wolp-site">
      <a className="wolp-skip-link" href="#ana-icerik">
        Ana içeriğe geç
      </a>

      <header className="wolp-header">
        <div className="wolp-container wolp-header__inner">
          <Brand />
          <DesktopNav items={navigation} />
          <MobileNav items={navigation} />
        </div>
      </header>

      <main id="ana-icerik" tabIndex={-1}>
        <Hero content={heroContent} />
        <ProductsSection products={products} />
        <AboutSection content={aboutContent} />
        <ContactSection content={contactContent} />
      </main>

      <Footer content={footerContent} />
    </div>
  );
}
