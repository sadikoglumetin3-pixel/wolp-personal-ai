import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { WolpApp } from "../components/WolpApp";

afterEach(() => cleanup());

describe("Wolp Personal AI tanıtım sitesi", () => {
  it("temel semantik bölgeleri ve ana mesajı gösterir", () => {
    render(<WolpApp />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /İşlerin sen dinlenirken de akışta kalsın/i,
      }),
    ).toBeInTheDocument();
  });

  it("sayfa içi ana navigasyon bağlantılarını sunar", () => {
    render(<WolpApp />);

    expect(screen.getByRole("navigation", { name: "Ana menü" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Özellikler" })).toHaveAttribute("href", "#ozellikler");
    expect(screen.getByRole("link", { name: "Nasıl çalışır?" })).toHaveAttribute("href", "#nasil-calisir");
    expect(screen.getByRole("link", { name: "Güvenlik" })).toHaveAttribute("href", "#guvenlik");
  });

  it("mobil menüyü erişilebilir biçimde açıp kapatır", () => {
    render(<WolpApp />);

    const openButton = screen.getByRole("button", { name: "Menüyü aç" });
    expect(openButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(openButton);

    const closeButton = screen.getByRole("button", { name: "Menüyü kapat" });
    expect(closeButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: "Ana menü" })).toHaveClass("is-open");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Menüyü aç" })).toHaveAttribute("aria-expanded", "false");
  });

  it("bir navigasyon bağlantısı seçildiğinde mobil menüyü kapatır", () => {
    render(<WolpApp />);

    fireEvent.click(screen.getByRole("button", { name: "Menüyü aç" }));
    fireEvent.click(screen.getByRole("link", { name: "Özellikler" }));

    expect(screen.getByRole("button", { name: "Menüyü aç" })).toHaveAttribute("aria-expanded", "false");
  });

  it("özellik, iş akışı ve güvenlik içeriğini gösterir", () => {
    render(<WolpApp />);

    expect(screen.getByRole("heading", { name: "Her şey tek çalışma alanında" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "AI iş akışları seninle çalışsın" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Kontrol her zaman sende" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Hedefini anlat" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Kritik kararlar otomatikleşmez." })).toBeInTheDocument();
  });

  it("kritik çağrı bağlantılarını ürün önizlemesine yönlendirir", () => {
    render(<WolpApp />);

    const links = screen.getAllByRole("link", { name: /demoyu keşfet|ürün ekranını incele|örnek alanı keşfet/i });
    expect(links.length).toBeGreaterThanOrEqual(3);

    for (const link of links) {
      expect(link).toHaveAttribute("href", "#demo");
    }
  });
});
