import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { products } from "../content";
import { WolpLandingPage } from "../WolpLandingPage";

class MockIntersectionObserver implements IntersectionObserver {
  readonly root = null;
  readonly rootMargin = "0px";
  readonly thresholds = [0];

  disconnect(): void {}

  observe(): void {}

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }

  unobserve(): void {}
}

class MockResizeObserver implements ResizeObserver {
  disconnect(): void {}

  observe(): void {}

  unobserve(): void {}
}

function setViewport(width: number, reducedMotion = false): void {
  Object.defineProperty(window, "innerWidth", {
    configurable: true,
    value: width,
  });

  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string): MediaQueryList => ({
      matches:
        (query.includes("prefers-reduced-motion") && reducedMotion) ||
        (query.includes("min-width") && width >= 900) ||
        (query.includes("max-width") && width < 900),
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(() => true),
    })),
  );

  fireEvent(window, new Event("resize"));
}

function getControlledMenuButton(): HTMLButtonElement {
  const button = screen
    .getAllByRole("button")
    .find((candidate) => candidate.hasAttribute("aria-expanded"));

  if (!(button instanceof HTMLButtonElement)) {
    throw new Error("Erişilebilir mobil menü düğmesi bulunamadı.");
  }

  return button;
}

function getSection(id: string): HTMLElement {
  const section = document.getElementById(id);

  if (!(section instanceof HTMLElement)) {
    throw new Error(`#${id} bölümü bulunamadı.`);
  }

  return section;
}

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  vi.stubGlobal("ResizeObserver", MockResizeObserver);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("WolpLandingPage masaüstü deneyimi", () => {
  beforeEach(() => {
    setViewport(1440);
  });

  it("temel sayfa bölgelerini ve tek bir ana başlığı sunar", () => {
    render(<WolpLandingPage />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("link", { name: /ana içeriğe geç/i })).toHaveAttribute(
      "href",
      "#ana-icerik",
    );
  });

  it("ürünler, hakkımızda ve iletişim bölümlerini başlıklarıyla gösterir", () => {
    render(<WolpLandingPage />);

    for (const sectionId of ["urunler", "hakkimizda", "iletisim"]) {
      const section = getSection(sectionId);
      expect(within(section).getByRole("heading")).toBeInTheDocument();
    }
  });

  it("masaüstü navigasyonunda bütün ana bölümlere bağlantı verir", () => {
    render(<WolpLandingPage />);

    expect(screen.getAllByRole("navigation").length).toBeGreaterThanOrEqual(1);

    for (const sectionId of ["urunler", "hakkimizda", "iletisim"]) {
      const links = screen
        .getAllByRole("link")
        .filter((link) => link.getAttribute("href") === `#${sectionId}`);

      expect(links.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("içerikte tanımlanan bütün ürünleri semantik kartlar olarak gösterir", () => {
    render(<WolpLandingPage />);

    const productSection = getSection("urunler");
    expect(within(productSection).getAllByRole("article")).toHaveLength(products.length);
  });

  it("iletişim bölümünde doğrudan erişilebilir bir iletişim bağlantısı sunar", () => {
    render(<WolpLandingPage />);

    const contactSection = getSection("iletisim");
    const contactLinks = within(contactSection)
      .getAllByRole("link")
      .filter((link) => /^(mailto:|tel:)/.test(link.getAttribute("href") ?? ""));

    expect(contactLinks.length).toBeGreaterThanOrEqual(1);
  });
});

describe("WolpLandingPage mobil deneyimi", () => {
  beforeEach(() => {
    setViewport(390);
  });

  it("mobil menüyü erişilebilir durum bilgisiyle açıp kapatır", () => {
    render(<WolpLandingPage />);

    const menuButton = getControlledMenuButton();
    const controlledId = menuButton.getAttribute("aria-controls");

    expect(controlledId).toBeTruthy();
    expect(menuButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(menuButton);

    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(menuButton).toHaveAccessibleName(/menüyü kapat/i);
    expect(document.getElementById(controlledId as string)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(menuButton).toHaveAccessibleName(/menüyü aç/i);
  });

  it("mobil menüden bir bölüm seçildiğinde menüyü kapatır", () => {
    render(<WolpLandingPage />);

    const menuButton = getControlledMenuButton();
    fireEvent.click(menuButton);

    const controlledId = menuButton.getAttribute("aria-controls");
    const mobileNavigation = controlledId
      ? document.getElementById(controlledId)
      : null;

    if (!(mobileNavigation instanceof HTMLElement)) {
      throw new Error("Mobil navigasyon bölgesi bulunamadı.");
    }

    const productsLink = within(mobileNavigation)
      .getAllByRole("link")
      .find((link) => link.getAttribute("href") === "#urunler");

    if (!(productsLink instanceof HTMLAnchorElement)) {
      throw new Error("Mobil ürünler bağlantısı bulunamadı.");
    }

    fireEvent.click(productsLink);

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("mobil görünümde ana içerik ve bütün zorunlu bölümleri korur", () => {
    render(<WolpLandingPage />);

    expect(screen.getByRole("main")).toHaveAttribute("id", "ana-icerik");
    expect(getSection("urunler")).toBeInTheDocument();
    expect(getSection("hakkimizda")).toBeInTheDocument();
    expect(getSection("iletisim")).toBeInTheDocument();
  });

  it("azaltılmış hareket tercihinde içerik ve navigasyonu kullanılabilir tutar", () => {
    setViewport(390, true);
    render(<WolpLandingPage />);

    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(getControlledMenuButton()).toHaveAttribute("aria-expanded", "false");
  });
});
