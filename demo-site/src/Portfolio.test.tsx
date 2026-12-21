import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Portfolio } from "./Portfolio";

afterEach(() => cleanup());

describe("kişisel portföy sitesi", () => {
  it("temel semantik bölgeleri ve ana başlığı gösterir", () => {
    render(<Portfolio />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Dijital ürünleri insanlar için tasarlıyorum/i,
      }),
    ).toBeInTheDocument();
  });

  it("portföy navigasyonunu doğru bölümlere bağlar", () => {
    render(<Portfolio />);

    const navigation = screen.getByRole("navigation", { name: "Portföy menüsü" });
    expect(navigation).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Projeler" })).toHaveAttribute("href", "#projeler");
    expect(screen.getByRole("link", { name: "Hakkımda" })).toHaveAttribute("href", "#hakkimda");
    expect(screen.getByRole("link", { name: "Deneyim" })).toHaveAttribute("href", "#deneyim");
    expect(screen.getByRole("link", { name: "İletişim" })).toHaveAttribute("href", "#iletisim");
  });

  it("mobil menüyü açar, bağlantıyla kapatır ve erişilebilir durumu günceller", () => {
    render(<Portfolio />);

    const openButton = screen.getByRole("button", { name: "Menüyü aç" });
    expect(openButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(openButton);

    const closeButton = screen.getByRole("button", { name: "Menüyü kapat" });
    expect(closeButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: "Portföy menüsü" })).toHaveClass("is-open");

    fireEvent.click(screen.getByRole("link", { name: "Projeler" }));
    expect(screen.getByRole("button", { name: "Menüyü aç" })).toHaveAttribute("aria-expanded", "false");
  });

  it("Escape tuşuyla açık mobil menüyü kapatır", () => {
    render(<Portfolio />);

    fireEvent.click(screen.getByRole("button", { name: "Menüyü aç" }));
    fireEvent.keyDown(window, { key: "Escape" });

    expect(screen.getByRole("button", { name: "Menüyü aç" })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("navigation", { name: "Portföy menüsü" })).not.toHaveClass("is-open");
  });

  it("seçili projeleri ve deneyim kayıtlarını gösterir", () => {
    render(<Portfolio />);

    expect(screen.getByRole("heading", { name: "Nova Finance" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Arka Studio" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Pulse Health" })).toBeInTheDocument();
    expect(screen.getByText("Lead Product Designer")).toBeInTheDocument();
    expect(screen.getByText("Senior Product Designer")).toBeInTheDocument();
    expect(screen.getByText("Creative Developer")).toBeInTheDocument();
  });

  it("iletişim çağrısını e-posta adresine bağlar", () => {
    render(<Portfolio />);

    expect(screen.getByRole("link", { name: /merhaba@denizkaya.dev/i })).toHaveAttribute(
      "href",
      "mailto:merhaba@denizkaya.dev",
    );

    const projectLinks = screen.getAllByRole("link", { name: /Proje detaylarını konuşalım/i });
    expect(projectLinks).toHaveLength(3);
    for (const link of projectLinks) {
      expect(link).toHaveAttribute("href", "#iletisim");
    }
  });
});
