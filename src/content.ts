import type {
  Feature,
  NavigationItem,
  SecurityItem,
  WorkflowStep,
} from "./types";

export const navigation: NavigationItem[] = [
  { label: "Özellikler", href: "#ozellikler" },
  { label: "Nasıl çalışır?", href: "#nasil-calisir" },
  { label: "Güvenlik", href: "#guvenlik" },
];

export const features: Feature[] = [
  {
    number: "01",
    title: "Her şey tek çalışma alanında",
    description:
      "Projelerini, görevlerini, dosyalarını ve kararlarını bağlamını kaybetmeden aynı merkezden yönet.",
    icon: "workspace",
  },
  {
    number: "02",
    title: "AI iş akışları seninle çalışsın",
    description:
      "Tekrarlayan işleri Wolp'a aktar; planı, ilerlemeyi ve ortaya çıkan sonuçları canlı olarak takip et.",
    icon: "automation",
  },
  {
    number: "03",
    title: "Kontrol her zaman sende",
    description:
      "Yayınlama ve kalıcı değişiklik gibi kritik işlemler açık onayın olmadan uygulanmaz.",
    icon: "control",
  },
];

export const workflow: WorkflowStep[] = [
  {
    title: "Hedefini anlat",
    description:
      "Yapmak istediğin işi günlük dilde yaz veya sesli komutla paylaş.",
  },
  {
    title: "Planı gözden geçir",
    description:
      "Wolp işi anlaşılır adımlara ayırır, gerekli araçları ve onay noktalarını gösterir.",
  },
  {
    title: "İlerlemeyi takip et",
    description:
      "Görev bulutta sürerken gelişmeleri, çıktıları ve bekleyen kararları tek ekranda gör.",
  },
  {
    title: "Sonucu onayla",
    description:
      "Wolp tamamlanan işi özetler; kritik son adımı yalnızca sen onayladığında uygular.",
  },
];

export const securityItems: SecurityItem[] = [
  { number: "01", label: "Açık işlem geçmişi" },
  { number: "02", label: "Yönetilebilir AI yetkileri" },
  { number: "03", label: "Onay gerektiren kritik adımlar" },
];
