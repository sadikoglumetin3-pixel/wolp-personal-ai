import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { Product } from '../types';
import { wolpStyles } from '../styles';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { WolpButton } from './WolpButton';

export interface WolpProductsProps {
  products: Product[];
  onSelectProduct?: (product: Product) => void;
  onPrimaryAction?: () => void;
}

export function WolpProducts({ products, onSelectProduct, onPrimaryAction }: WolpProductsProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="products" className="scroll-mt-24 border-t border-white/10 bg-black py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className={wolpStyles.sectionEyebrow}>Ürünler</p>
          <h2 className={wolpStyles.sectionTitle}>Minimal tasarım, maksimum etki.</h2>
          <p className={wolpStyles.sectionLead}>
            Wolp Group ürünleri, sade arayüzleri yüksek performans ve ölçülebilir sonuçlarla birleştirir.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => {
            const card = (
              <article className="group h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_20px_80px_rgba(0,0,0,0.35)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/45">{product.category}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">{product.name}</h3>
                  </div>
                  <div className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-medium text-white/70">
                    {product.badge}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-6 text-white/70">{product.description}</p>

                <ul className="mt-6 space-y-3">
                  {product.features.map((feature) => (
                    <li key={feature.title} className="flex gap-3 text-sm text-white/75">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-black">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>
                        <span className="font-medium text-white">{feature.title}.</span> {feature.description}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex items-center justify-between gap-3">
                  <div className="text-sm text-white/60">{product.timeline}</div>
                  <WolpButton variant="ghost" size="sm" onClick={() => onSelectProduct?.(product)}>
                    İncele
                    <ArrowRight className="h-4 w-4" />
                  </WolpButton>
                </div>
              </article>
            );

            if (prefersReducedMotion) {
              return <div key={product.name}>{card}</div>;
            }

            return (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
              >
                {card}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <WolpButton variant="primary" onClick={onPrimaryAction}>
            Bize Ulaşın
          </WolpButton>
        </div>
      </div>
    </section>
  );
}
