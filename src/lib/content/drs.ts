export type DrsItemType = "device" | "module";

export type DrsItem = {
  type: DrsItemType;
  code: string;        // DRS108
  slug: string;        // drs108
  title: string;       // short title
  description: string; // one-liner
  highlights: string[]; // bullets for detail pages
};

export const DRS_ITEMS: DrsItem[] = [
  // Devices
  {
    type: "device",
    code: "DRS108",
    slug: "drs108",
    title: "8 Kanallı, Ekranlı, Masa Tipi Telsiz Kayıt Cihazı",
    description: "8-channel desktop recorder with display.",
    highlights: [
      "8 kanallı kayıt",
      "GPS (harici anten), NTP, PTP zaman referansı",
      "≤13 ms drift toleransı",
      "Kayıt başına SHA-256 hash (zaman sıralı)",
      "WAV + JSON/XML export",
      "Yetkili REST doğrulama + export sonrası verification",
      "Cluster seviyesinde gerçek paralel yazma / active-active destek",
    ],
  },
  {
    type: "device",
    code: "DRS108-4",
    slug: "drs108-4",
    title: "4 Kanallı, Ekranlı, Masa Tipi Telsiz Kayıt Cihazı",
    description: "4-channel desktop recorder with display.",
    highlights: [
      "4 kanallı kayıt",
      "GPS/NTP/PTP senkron zaman",
      "Kayıt başına SHA-256 hash",
      "WAV + JSON/XML export",
      "Yetkili doğrulama akışı",
    ],
  },
  {
    type: "device",
    code: "DRS104",
    slug: "drs104",
    title: "4 Kanallı, Ekransız, Masa Tipi Telsiz Kayıt Cihazı",
    description: "4-channel desktop recorder without display.",
    highlights: [
      "4 kanallı kayıt",
      "Ekransız masa tipi",
      "GPS/NTP/PTP zaman referansı",
      "Kayıt başına SHA-256 hash",
      "WAV + JSON/XML export",
    ],
  },
  {
    type: "device",
    code: "DRS104-8",
    slug: "drs104-8",
    title: "8 Kanallı, Ekransız, Masa Tipi Telsiz Kayıt Cihazı",
    description: "8-channel desktop recorder without display.",
    highlights: [
      "8 kanallı kayıt",
      "Ekransız masa tipi",
      "GPS/NTP/PTP zaman referansı",
      "Kayıt başına SHA-256 hash",
      "WAV + JSON/XML export",
    ],
  },
  {
    type: "device",
    code: "DRS102",
    slug: "drs102",
    title: "2 Kanallı, Ekransız, Masa Tipi Telsiz Kayıt Cihazı",
    description: "2-channel desktop recorder without display.",
    highlights: [
      "2 kanallı kayıt",
      "Ekransız masa tipi",
      "GPS/NTP/PTP zaman referansı",
      "Kayıt başına SHA-256 hash",
      "WAV + JSON/XML export",
    ],
  },
  {
    type: "device",
    code: "DRS108-R",
    slug: "drs108-r",
    title: "8 Kanallı, Ekransız, Rack Tipi Telsiz Kayıt Cihazı",
    description: "8-channel rack recorder without display.",
    highlights: [
      "8 kanallı rack tip",
      "RAID 1 opsiyonu, redundant power opsiyonel",
      "GPS/NTP/PTP zaman referansı",
      "Kayıt başına SHA-256 hash",
      "WAV + JSON/XML export",
    ],
  },
  {
    type: "device",
    code: "DRS104-R",
    slug: "drs104-r",
    title: "4 Kanallı, Ekransız, Rack Tipi Telsiz Kayıt Cihazı",
    description: "4-channel rack recorder without display.",
    highlights: [
      "4 kanallı rack tip",
      "RAID 1 opsiyonu, redundant power opsiyonel",
      "GPS/NTP/PTP zaman referansı",
      "Kayıt başına SHA-256 hash",
      "WAV + JSON/XML export",
    ],
  },

  // Modules
  {
    type: "module",
    code: "DRS-LIVL",
    slug: "drs-livl",
    title: "Uzaktan Dinleme Modülü",
    description: "Remote listening module for authorized monitoring workflows.",
    highlights: [
      "Yetkilendirmeye bağlı uzaktan dinleme",
      "Audit/izlenebilirlik yaklaşımıyla tasarlanır",
    ],
  },
  {
    type: "module",
    code: "DRS-TRAN",
    slug: "drs-tran",
    title: "Transkript Modülü",
    description: "Transcription module (controlled disclosure).",
    highlights: [
      "Transkript üretimi",
      "Kontrollü detay paylaşımı",
    ],
  },
  {
    type: "module",
    code: "DRS-CUSR",
    slug: "drs-cusr",
    title: "Özelleştirilmiş Raporlama Modülü",
    description: "Custom reporting module.",
    highlights: [
      "Özelleştirilmiş raporlama",
      "Yetki tabanlı erişim",
    ],
  },
  {
    type: "module",
    code: "DRS-RAID",
    slug: "drs-raid",
    title: "RAID Modülü",
    description: "RAID capabilities for resilience (e.g., RAID1).",
    highlights: [
      "RAID 1",
      "Süreklilik odaklı yapı",
    ],
  },
  {
    type: "module",
    code: "DRS-SIPS",
    slug: "drs-sips",
    title: "IP Telefon Kayıt Modülü (SIP)",
    description: "SIP IP telephony recording module.",
    highlights: [
      "SIP kayıt",
      "WAV + JSON/XML export entegrasyonu",
    ],
  },
];

export function getDrsItem(slug: string) {
  return DRS_ITEMS.find((x) => x.slug === slug.toLowerCase());
}

export const DRS_DEVICE_ITEMS = DRS_ITEMS.filter((x) => x.type === "device");
export const DRS_MODULE_ITEMS = DRS_ITEMS.filter((x) => x.type === "module");
