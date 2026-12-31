import React, { useMemo, useState } from 'react';
import { WolpBackground } from '../components/WolpBackground';
import { WolpNav } from '../components/WolpNav';
import { WolpHero } from '../components/WolpHero';
import { WolpProducts } from '../components/WolpProducts';
import { WolpAbout } from '../components/WolpAbout';
import { WolpContact } from '../components/WolpContact';
import { WolpFooter } from '../components/WolpFooter';
import { wolpContent } from '../content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useSectionTracker } from '../hooks/useSectionTracker';
import type { Product, SectionId } from '../types';

export interface WolpPageProps {
  onSectionChange?: (section: SectionId) => void;
}

export function WolpPage({ onSectionChange }: WolpPageProps) {
  const reducedMotion = useReducedMotion();
  const { activeSection, registerSection, scrollToSection } = useSectionTracker();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const selectedProductIndex = useMemo(() => {
    if (!selectedProduct) {
      return -1;
    }

    return wolpContent.products.findIndex((product) => product.id === selectedProduct.id);
  }, [selectedProduct]);

  const handleNavigate = (section: SectionId) => {
    scrollToSection(section);
    onSectionChange?.(section);
  };

  const handleContactClick = () => {
    handleNavigate('contact');
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    onSectionChange?.('products');
    scrollToSection('products');
  };

  const handlePrimaryAction = () => {
    const target = selectedProduct ?? wolpContent.products[0] ?? null;

    if (target) {
      handleSelectProduct(target);
      return;
    }

    handleNavigate('contact');
  };

  const handleSubmitContact = () => {
    handleNavigate('contact');
  };

  return (
    <div className="wolp-page" data-reduced-motion={reducedMotion ? 'true' : 'false'}>
      <WolpBackground reducedMotion={reducedMotion} />

      <WolpNav
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onContactClick={handleContactClick}
      />

      <main className="wolp-page__main" id="main-content">
        <section ref={registerSection('home')} id="home" aria-label="Giriş bölümü">
          <WolpHero
            title={wolpContent.hero.title}
            eyebrow={wolpContent.hero.eyebrow}
            subtitle={wolpContent.hero.subtitle}
            primaryActionLabel={wolpContent.hero.primaryActionLabel}
            secondaryActionLabel={wolpContent.hero.secondaryActionLabel}
            onPrimaryAction={handlePrimaryAction}
            onSecondaryAction={handleContactClick}
            highlight={selectedProduct?.name ?? wolpContent.hero.highlight}
          />
        </section>

        <section ref={registerSection('products')} id="products" aria-label="Ürünler bölümü">
          <WolpProducts
            products={wolpContent.products}
            onSelectProduct={handleSelectProduct}
            onPrimaryAction={handlePrimaryAction}
          />
        </section>

        <section ref={registerSection('about')} id="about" aria-label="Hakkımızda bölümü">
          <WolpAbout section={wolpContent.about} stats={wolpContent.stats} />
        </section>

        <section ref={registerSection('contact')} id="contact" aria-label="İletişim bölümü">
          <WolpContact
            section={wolpContent.contact}
            channels={wolpContent.channels}
            onSubmitContact={handleSubmitContact}
          />
        </section>
      </main>

      <WolpFooter
        companyName={wolpContent.companyName}
        socialLinks={wolpContent.socialLinks}
        activeSection={activeSection}
        selectedProductName={selectedProduct?.name}
        selectedProductIndex={selectedProductIndex >= 0 ? selectedProductIndex : undefined}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
