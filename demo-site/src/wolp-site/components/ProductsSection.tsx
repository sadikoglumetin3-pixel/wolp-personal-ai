import type { CSSProperties } from "react";
import { products as defaultProducts } from "../content";
import { getStaggerDelay } from "../animations";
import type { Product, SectionHeading } from "../types";

export interface ProductsSectionProps {
  products?: readonly Product[];
  items?: readonly Product[];
  heading?: SectionHeading;
  className?: string;
}

type UnknownRecord = Readonly<Record<string, unknown>>;

interface NormalizedProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: readonly string[];
  href?: string;
  status?: string;
  accent?: string;
}

function toRecord(value: unknown): UnknownRecord {
  return typeof value === "object" && value !== null
    ? (value as UnknownRecord)
    : {};
}

function readString(
  source: UnknownRecord,
  keys: readonly string[],
  fallback = "",
): string {
  for (const key of keys) {
    const value = source[key];

    if (typeof value === "string" && value.trim().length > 0) {
      return value;
    }
  }

  return fallback;
}

function readStringList(
  source: UnknownRecord,
  keys: readonly string[],
): readonly string[] {
  for (const key of keys) {
    const value = source[key];

    if (Array.isArray(value)) {
      return value.filter(
        (item): item is string =>
          typeof item === "string" && item.trim().length > 0,
      );
    }
  }

  return [];
}

function slugify(value: string): string {
  return value
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ş/g, "s")
    .replace(/ç/g, "c")
    .replace(/ö/g, "o")
    .replace(/ü/g, "u")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeProduct(product: Product, index: number): NormalizedProduct {
  const source = toRecord(product);
  const name = readString(source, ["name", "title"], `Wolp ${index + 1}`);
  const id = readString(source, ["id", "slug"], slugify(name));
  const tagline = readString(source, ["tagline", "eyebrow", "category"]);
  const description = readString(source, ["description", "summary", "intro"]);
  const features = readStringList(source, [
    "features",
    "highlights",
    "capabilities",
  ]);
  const href = readString(source, ["href", "url", "link"]);
  const status = readString(source, ["status", "badge"]);
  const accent = readString(source, ["accent", "color"]);

  return {
    id: id || `urun-${index + 1}`,
    name,
    tagline,
    description,
    features,
    ...(href ? { href } : {}),
    ...(status ? { status } : {}),
    ...(accent ? { accent } : {}),
  };
}

function headingContent(heading?: SectionHeading) {
  const source = toRecord(heading);

  return {
    eyebrow: readString(source, ["eyebrow", "kicker", "overline"], "ÜRÜNLER"),
    title: readString(
      source,
      ["title", "heading"],
      "Birlikte çalışan ürünler. Tek bir Wolp deneyimi.",
    ),
    description: readString(
      source,
      ["description", "intro", "subtitle"],
      "İnsanların ve işletmelerin daha az karmaşayla daha çok ilerlemesi için tasarlanan sade, bağlantılı ürünler.",
    ),
  };
}

export function ProductsSection({
  products,
  items,
  heading,
  className,
}: ProductsSectionProps) {
  const productItems = products ?? items ?? defaultProducts;
  const normalizedProducts = productItems.map(normalizeProduct);
  const sectionHeading = headingContent(heading);
  const sectionClassName = ["wolp-products", className]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      className={sectionClassName}
      id="urunler"
      aria-labelledby="wolp-products-title"
    >
      <div className="wolp-container">
        <header className="wolp-products__header">
          <div>
            <p className="wolp-eyebrow wolp-reveal wolp-reveal--fade">
              <span aria-hidden="true" />
              {sectionHeading.eyebrow}
            </p>
            <h2
              className="wolp-products__title wolp-reveal wolp-reveal--up"
              id="wolp-products-title"
              style={
                {
                  "--wolp-stagger-delay": `${getStaggerDelay(1)}ms`,
                } as CSSProperties
              }
            >
              {sectionHeading.title}
            </h2>
          </div>
          <p
            className="wolp-products__intro wolp-reveal wolp-reveal--up"
            style={
              {
                "--wolp-stagger-delay": `${getStaggerDelay(2)}ms`,
              } as CSSProperties
            }
          >
            {sectionHeading.description}
          </p>
        </header>

        {normalizedProducts.length > 0 ? (
          <div className="wolp-products__grid">
            {normalizedProducts.map((product, index) => {
              const cardStyle = {
                "--wolp-stagger-delay": `${getStaggerDelay(index + 1)}ms`,
                ...(product.accent
                  ? { "--wolp-product-accent": product.accent }
                  : {}),
              } as CSSProperties;

              return (
                <article
                  className={`wolp-product-card wolp-product-card--${
                    index % 3
                  } wolp-reveal wolp-reveal--up`}
                  id={product.id}
                  key={product.id}
                  style={cardStyle}
                >
                  <div className="wolp-product-card__topline">
                    <span className="wolp-product-card__index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {product.status ? (
                      <span className="wolp-product-card__status">
                        <span aria-hidden="true" />
                        {product.status}
                      </span>
                    ) : null}
                  </div>

                  <div className="wolp-product-card__visual" aria-hidden="true">
                    <span className="wolp-product-card__glyph">
                      {product.name.charAt(0).toLocaleUpperCase("tr-TR")}
                    </span>
                    <span className="wolp-product-card__orbit" />
                  </div>

                  <div className="wolp-product-card__content">
                    {product.tagline ? (
                      <p className="wolp-product-card__tagline">
                        {product.tagline}
                      </p>
                    ) : null}
                    <h3>{product.name}</h3>
                    {product.description ? <p>{product.description}</p> : null}

                    {product.features.length > 0 ? (
                      <ul aria-label={`${product.name} özellikleri`}>
                        {product.features.map((feature) => (
                          <li key={feature}>
                            <span aria-hidden="true">✓</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  {product.href ? (
                    <a
                      className="wolp-product-card__link"
                      href={product.href}
                      aria-label={`${product.name} hakkında daha fazla bilgi`}
                    >
                      <span>Keşfet</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </article>
              );
            })}
          </div>
        ) : (
          <p className="wolp-products__empty" role="status">
            Ürün bilgileri yakında burada yer alacak.
          </p>
        )}
      </div>
    </section>
  );
}
