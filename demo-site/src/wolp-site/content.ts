import type { WolpSiteContent } from "./types";

export const siteContent = {
  brandName: "Wolp Group",
  navigation: [
    { label: "Ürünler", href: "#urunler" },
    { label: "Hakkımızda", href: "#hakkimizda" },
    { label: "İletişim", href: "#iletisim" },
  ],
  hero: {
    eyebrow: "WOLP GROUP · INTELLIGENT SYSTEMS",
    title: "İşin geleceğini",
    highlightedTitle: "bugünden tasarlıyoruz.",
    description:
      "İnsanların ve işletmelerin daha sakin, hızlı ve kontrollü çalışmasını sağlayan yapay zekâ ürünleri geliştiriyoruz.",
    primaryAction: {
      label: "Ürünleri keşfet",
      href: "#urunler",
      variant: "primary",
      ariaLabel: "Wolp Group ürünlerini keşfet",
    },
    secondaryAction: {
      label: "Bizi tanıyın",
      href: "#hakkimizda",
      variant: "text",
      ariaLabel: "Wolp Group hakkında bilgi alın",
    },
    proofPoints: ["İnsan odaklı tasarım", "Kontrollü otomasyon", "Ölçeklenebilir altyapı"],
  },
  productsHeading: {
    eyebrow: "ÜRÜNLER",
    title: "Tek vizyon. Birbirini tamamlayan sistemler.",
    description:
      "Kişisel üretkenlikten işletme operasyonlarına kadar her katmanda anlaşılır ve güvenilir deneyimler.",
  },
  products: [
    {
      id: "personal-ai",
      number: "01",
      name: "Wolp Personal AI",
      category: "Kişisel yönetim merkezi",
      description:
        "Projeleri, görevleri ve günlük iş akışlarını tek bir bağlam içinde planlayan kişisel yapay zekâ çalışma alanı.",
      features: ["Bağlam odaklı çalışma", "Onaylı işlemler", "Cihazlar arası erişim"],
      status: "Geliştiriliyor",
      accent: "violet",
    },
    {
      id: "business-os",
      number: "02",
      name: "Wolp Business OS",
      category: "İşletme operasyon sistemi",
      description:
        "Ekiplerin müşteri, süreç ve operasyonlarını daha görünür ve yönetilebilir hâle getiren merkezi sistem.",
      features: ["Merkezi operasyon", "Rol bazlı kontrol", "Ölçeklenebilir iş akışları"],
      status: "Geliştiriliyor",
      accent: "blue",
    },
    {
      id: "voice-agent",
      number: "03",
      name: "Wolp Voice Agent",
      category: "Yapay zekâ destekli iletişim",
      description:
        "Telefon görüşmelerini doğal, tutarlı ve ölçülebilir deneyimlere dönüştürmek için tasarlanan sesli ajan.",
      features: ["Doğal konuşma", "Süreç entegrasyonu", "İzlenebilir etkileşimler"],
      status: "Geliştiriliyor",
      accent: "silver",
    },
  ],
  about: {
    heading: {
      eyebrow: "HAKKIMIZDA",
      title: "Teknoloji görünmez olduğunda iş daha insani olur.",
      description:
        "Wolp Group, karmaşık sistemleri yalın deneyimlere dönüştüren yapay zekâ ürünleri tasarlar.",
    },
    statement:
      "Amacımız daha fazla araç üretmek değil; insanların karar vermesini kolaylaştıran, kontrolü kullanıcıda bırakan ve birlikte çalışan ürünler oluşturmaktır.",
    values: [
      {
        number: "01",
        title: "Yalınlık",
        description: "Her özelliği net bir ihtiyaca bağlar, gereksiz karmaşayı deneyimden çıkarırız.",
      },
      {
        number: "02",
        title: "Güven",
        description: "Kritik işlemleri görünür, izlenebilir ve kullanıcının onayına bağlı tasarlarız.",
      },
      {
        number: "03",
        title: "Süreklilik",
        description: "Bugünün ihtiyacını karşılarken yarının ölçeğine uyum sağlayan sistemler kurarız.",
      },
    ],
  },
  contact: {
    heading: {
      eyebrow: "İLETİŞİM",
      title: "Birlikte ne inşa edebiliriz?",
      description:
        "Ürünlerimiz, iş birlikleri veya Wolp Group hakkında konuşmak için bize kısa bir mesaj bırakın.",
    },
    prompt: "Fikrinizi birkaç cümleyle anlatın; görüşmenizi doğru bağlamla başlatalım.",
    links: [
      { label: "hello@wolp.group", href: "mailto:hello@wolp.group" },
      { label: "+90 212 000 00 00", href: "tel:+902120000000" },
    ],
    fields: [
      {
        id: "contact-name",
        name: "name",
        label: "Adınız",
        type: "text",
        autoComplete: "name",
        placeholder: "Adınızı yazın",
        required: true,
      },
      {
        id: "contact-email",
        name: "email",
        label: "E-posta adresiniz",
        type: "email",
        autoComplete: "email",
        placeholder: "E-posta adresinizi yazın",
        required: true,
      },
      {
        id: "contact-message",
        name: "message",
        label: "Mesajınız",
        type: "textarea",
        placeholder: "Nasıl yardımcı olabiliriz?",
        required: true,
      },
    ],
    submitLabel: "Mesajı hazırla",
    successMessage: "Mesajınız hazırlandı. Göndermeden önce bilgilerinizi kontrol edebilirsiniz.",
    privacyNote: "Bilgileriniz yalnızca iletişim talebinizi değerlendirmek amacıyla kullanılır.",
  },
  footer: {
    tagline: "İnsanlar ve işletmeler için yalın, güvenilir yapay zekâ sistemleri.",
    backToTopLabel: "Başa dön",
    links: [
      { label: "Ürünler", href: "#urunler" },
      { label: "Hakkımızda", href: "#hakkimizda" },
      { label: "İletişim", href: "#iletisim" },
    ],
  },
} as const satisfies WolpSiteContent;

export const navigation = siteContent.navigation;
export const heroContent = siteContent.hero;
export const products = siteContent.products;
export const aboutContent = siteContent.about;
export const contactContent = siteContent.contact;
export const footerContent = siteContent.footer;
