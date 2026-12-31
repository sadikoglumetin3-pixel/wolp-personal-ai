import type { WolpContent } from './types';

export const wolpContent: WolpContent = {
  brand: {
    name: 'Wolp Group',
    claim: 'Minimalist. Fast. Quietly premium.',
    subtitle: 'Apple ruhunda, siyah temada, net ve rafine bir dijital deneyim.'
  },
  nav: [
    { id: 'home', label: 'Ana Sayfa' },
    { id: 'products', label: 'Ürünler' },
    { id: 'about', label: 'Hakkımızda' },
    { id: 'contact', label: 'İletişim' }
  ],
  hero: {
    title: 'Wolp Group ile sade görünen, güçlü hissedilen deneyimler.',
    description:
      'Dijital ürünleri, markaları ve ekipleri; dikkat dağıtmayan, yüksek kontrastlı ve akıcı arayüzlerle konumlandırıyoruz.',
    primaryCta: {
      label: 'Ürünleri İncele',
      href: '#products'
    },
    secondaryCta: {
      label: 'İletişime Geç',
      href: '#contact'
    }
  },
  products: [
    {
      id: 'studio',
      name: 'Wolp Studio',
      tagline: 'Marka ve ürün anlatımı için premium görünüm',
      description:
        'Kurumsal sunumlar, ürün sayfaları ve lansman deneyimleri için minimal, animasyonlu bir tasarım sistemi.',
      priceLabel: 'Başlangıç: 0,50$ bütçe dostu kurulum',
      accent: 'rgba(255,255,255,0.92)',
      features: [
        { title: 'Hızlı kurulum', description: 'Modern, hafif ve kolay genişletilebilir yapı.' },
        { title: 'Apple minimalizmi', description: 'Siyah zemin, net tipografi ve rafine boşluklar.' },
        { title: 'İşlevsel CTA', description: 'Butonlar ve gezinme bağlantıları doğrudan çalışır.' }
      ],
      ctaLabel: 'Demo Önizlemesi',
      ctaHref: '#home'
    },
    {
      id: 'signal',
      name: 'Wolp Signal',
      tagline: 'Performans odaklı iletişim katmanı',
      description:
        'Kullanıcıyı yormayan etkileşimler, erişilebilir kontrastlar ve mobilde taşmayan düzen.',
      priceLabel: 'Operasyonel maliyet: minimum',
      accent: 'rgba(255,255,255,0.78)',
      features: [
        { title: 'Düşük hareket', description: 'Animasyonlar azaltılabilir kullanıcı tercihlerine uyum sağlar.' },
        { title: 'Erişilebilirlik', description: 'Semantik yapı ve odak durumları önceliklidir.' },
        { title: 'Responsive', description: 'Mobil ve masaüstünde dengeli bir deneyim sunar.' }
      ],
      ctaLabel: 'Detayları Gör',
      ctaHref: '#about'
    },
    {
      id: 'core',
      name: 'Wolp Core',
      tagline: 'Gelecek için ölçeklenebilir temel',
      description:
        'İçerik modeli, stil tokenları ve hook yapılarıyla daha büyük yapılara hazır sağlam bir çekirdek.',
      priceLabel: 'Kurumsal uyumlu mimari',
      accent: 'rgba(255,255,255,0.66)',
      features: [
        { title: 'Modüler yapı', description: 'Bölümler bağımsız büyütülebilir.' },
        { title: 'Temiz içerik modeli', description: 'Veri ile görünüm ayrıştırılır.' },
        { title: 'Bakımı kolay', description: 'Yeni alanlar ve içerikler kolayca eklenebilir.' }
      ],
      ctaLabel: 'İletişim Kur',
      ctaHref: '#contact'
    }
  ],
  about: {
    section: {
      id: 'about',
      title: 'Hakkımızda',
      eyebrow: 'Wolp Group',
      description:
        'Tasarımla teknolojiyi bir araya getirerek sade ama akılda kalan dijital kimlikler oluşturuyoruz.'
    },
    paragraphs: [
      'Wolp Group, minimal görünümün gücüne inanan bir ürün ve marka yaklaşımını temsil eder.',
      'Amacımız, ziyaretçiyi gereksiz detaylarla yormadan güven veren, premium ve hızlı çalışan deneyimler sunmaktır.',
      'Siyah temalı, yüksek kontrastlı ve erişilebilir sistemler bizim için estetik kadar işlevsellik de demektir.'
    ],
    stats: [
      { label: 'Tasarım ilkesi', value: 'Az ama öz' },
      { label: 'Odak', value: 'Net iletişim' },
      { label: 'Hedef', value: 'Güven veren marka deneyimi' }
    ]
  },
  contact: {
    section: {
      id: 'contact',
      title: 'İletişim',
      eyebrow: 'Bize ulaşın',
      description:
        'Yeni bir proje, ürün sayfası veya kurumsal tanıtım fikriniz varsa kısa bir mesaj yeterli.'
    },
    channels: [
      { label: 'E-posta', value: 'hello@wolpgroup.example', href: 'mailto:hello@wolpgroup.example' },
      { label: 'Telefon', value: '+90 (000) 000 00 00', href: 'tel:+900000000000' },
      { label: 'Konum', value: 'İstanbul, Türkiye', href: 'https://maps.google.com', external: true }
    ],
    note: 'Yanıtlar için tek tıklama yeterli; tüm butonlar ve bağlantılar doğrudan çalışır.'
  }
};
