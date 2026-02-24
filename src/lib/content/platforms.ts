export type PlatformId =
  | "prolupus-drs"
  | "plusqore"
  | "prolupus-drg"
  | "prolupus-brh"
  | "prolupus-rrc"
  | "prolupus-eed"
  | "prolupus-mvlt"
  | "blurad";

export type PlatformModel = {
  code: string;       // DRS108
  slug: string;       // drs108
  title: string;      // short title
  description: string;
  highlights: string[];
};

export type Platform = {
  id: PlatformId;
  name: string;       // PROLUPUS DRS
  subtitle: string;   // short
  description: string;
  anchors?: string[]; // keywords / reputation anchors
  models: PlatformModel[];
};

export const PLATFORMS: Platform[] = [
  {
    id: "prolupus-drs",
    name: "PROLUPUS DRS",
    subtitle: "Ses Kayıt Platformu (Evidence-Grade Recording)",
    description:
      "Distributed radio recording platform engineered for protocol-independent timestamping, per-record SHA-256 integrity, and controlled verification.",
    anchors: ["SHA-256", "GPS/NTP/PTP", "≤13 ms drift", "REST verification", "WAV + JSON/XML"],
    models: [
      {
        code: "DRS108",
        slug: "drs108",
        title: "8 Kanallı, Ekranlı, Masa Tipi Telsiz Kayıt Cihazı",
        description: "8-channel desktop recorder with display.",
        highlights: [
          "GPS (harici anten) + NTP + PTP zaman referansı",
          "≤13 ms drift toleransı",
          "Kayıt başına SHA-256 hash (zaman sıralı)",
          "WAV + JSON/XML export",
          "Yetkili REST doğrulama + export sonrası verification",
          "Cluster seviyesinde gerçek paralel yazma / active-active",
        ],
      },
      {
        code: "DRS108-4",
        slug: "drs108-4",
        title: "4 Kanallı, Ekranlı, Masa Tipi Telsiz Kayıt Cihazı",
        description: "4-channel desktop recorder with display.",
        highlights: ["GPS/NTP/PTP", "SHA-256 per record", "WAV + JSON/XML export"],
      },
      {
        code: "DRS104",
        slug: "drs104",
        title: "4 Kanallı, Ekransız, Masa Tipi Telsiz Kayıt Cihazı",
        description: "4-channel desktop recorder without display.",
        highlights: ["GPS/NTP/PTP", "SHA-256 per record", "WAV + JSON/XML export"],
      },
      {
        code: "DRS104-8",
        slug: "drs104-8",
        title: "8 Kanallı, Ekransız, Masa Tipi Telsiz Kayıt Cihazı",
        description: "8-channel desktop recorder without display.",
        highlights: ["GPS/NTP/PTP", "SHA-256 per record", "WAV + JSON/XML export"],
      },
      {
        code: "DRS102",
        slug: "drs102",
        title: "2 Kanallı, Ekransız, Masa Tipi Telsiz Kayıt Cihazı",
        description: "2-channel desktop recorder without display.",
        highlights: ["GPS/NTP/PTP", "SHA-256 per record", "WAV + JSON/XML export"],
      },
      {
        code: "DRS108-R",
        slug: "drs108-r",
        title: "8 Kanallı, Ekransız, Rack Tipi Telsiz Kayıt Cihazı",
        description: "8-channel rack recorder without display.",
        highlights: ["RAID 1 opsiyon", "Redundant power opsiyon", "SHA-256 per record", "WAV + JSON/XML export"],
      },
      {
        code: "DRS104-R",
        slug: "drs104-r",
        title: "4 Kanallı, Ekransız, Rack Tipi Telsiz Kayıt Cihazı",
        description: "4-channel rack recorder without display.",
        highlights: ["RAID 1 opsiyon", "Redundant power opsiyon", "SHA-256 per record", "WAV + JSON/XML export"],
      },
      // Modules as authority anchors too
      {
        code: "DRS-LIVL",
        slug: "drs-livl",
        title: "Telsiz Kayıt Cihazı Uzaktan Dinleme Modülü",
        description: "Remote listening module (authorized workflows).",
        highlights: ["Yetkilendirme doğrultusunda", "Audit/izlenebilirlik yaklaşımı"],
      },
      {
        code: "DRS-TRAN",
        slug: "drs-tran",
        title: "Telsiz Kayıt Cihazı Transkript Modülü",
        description: "Transcription module (controlled disclosure).",
        highlights: ["Kontrollü detay", "Kurumsal kullanım senaryoları"],
      },
      {
        code: "DRS-CUSR",
        slug: "drs-cusr",
        title: "Telsiz Kayıt Cihazı Özelleştirilmiş Raporlama Modülü",
        description: "Custom reporting module.",
        highlights: ["Özelleştirme", "Yetki tabanlı erişim"],
      },
      {
        code: "DRS-RAID",
        slug: "drs-raid",
        title: "Telsiz Kayıt Cihazı RAID Modülü",
        description: "RAID module (e.g., RAID 1).",
        highlights: ["RAID 1", "Süreklilik odaklı"],
      },
      {
        code: "DRS-SIPS",
        slug: "drs-sips",
        title: "Telsiz Kayıt Cihazı IP Telefon Kayıt Modülü",
        description: "SIP IP telephony recording module.",
        highlights: ["SIP", "WAV + JSON/XML export entegrasyonu"],
      },
    ],
  },

  {
    id: "plusqore",
    name: "PLUSQORE",
    subtitle: "Bas-Konuş Platformu (PTT Ecosystem)",
    description:
      "Mission-critical push-to-talk and dispatch ecosystem with dual commercial model (perpetual licensing or hardware + SaaS).",
    anchors: ["SaaS / On-Prem", "Dispatch", "Geo-fence", "Task management", "Video verify"],
    models: [
      { code: "Plusqore A3220", slug: "a3220", title: "Bas-Konuş Terminali", description: "PTT terminal.", highlights: ["Terminal", "Kurumsal saha kullanım"] },
      { code: "Plusqore A3220EX", slug: "a3220ex", title: "Bas-Konuş Terminali (EX)", description: "PTT terminal EX.", highlights: ["EX varyant", "Kurumsal kullanım"] },
      { code: "Plusqore A3377", slug: "a3377", title: "Bas-Konuş Terminali", description: "PTT terminal.", highlights: ["Terminal", "Kurumsal kullanım"] },
      { code: "Plusqore A3388", slug: "a3388", title: "Bas-Konuş Terminali", description: "PTT terminal.", highlights: ["Terminal", "Kurumsal kullanım"] },
      { code: "Plusqore A33388EX", slug: "a33388ex", title: "Bas-Konuş Terminali (EX)", description: "PTT terminal EX.", highlights: ["EX varyant", "Kurumsal kullanım"] },
      { code: "Plusqore M327", slug: "m327", title: "Bas-Konuş Terminali", description: "PTT terminal.", highlights: ["Terminal", "Kurumsal kullanım"] },

      { code: "PLUSQORE Sevk Konsolu", slug: "dispatch-console", title: "Sevk Konsolu Uygulaması", description: "Dispatch console application.", highlights: ["Sevk/operasyon", "Kurumsal kontrol"] },
      { code: "PLUS-GEOL", slug: "plus-geol", title: "Geo-Fence Modülü", description: "Geo-fence module.", highlights: ["Geo-fence", "Saha kontrol"] },
      { code: "PLUS-CLOR", slug: "plus-clor", title: "Bulut Sunucu Modülü", description: "Cloud server module.", highlights: ["Cloud", "SaaS"] },
      { code: "PLUS-DUMA", slug: "plus-duma", title: "Görev Yönetimi Modülü", description: "Task management module.", highlights: ["Görev yönetimi", "Operasyon"] },
      { code: "PLUS-PATR", slug: "plus-patr", title: "Devriye Takip Modülü", description: "Patrol tracking module.", highlights: ["Devriye takibi", "Saha"] },
      { code: "PLUS-VIVE", slug: "plus-vive", title: "Görüntülü Teyit Modülü", description: "Video verification module.", highlights: ["Video teyit", "Operasyon"] },
      { code: "PLUS-VICO", slug: "plus-vico", title: "Görüntülü Görüşme Modülü", description: "Video call module.", highlights: ["Video görüşme", "İş akışları"] },

      { code: "PLUSQORE Mobil", slug: "mobile", title: "Mobil Uygulama", description: "Mobile app.", highlights: ["Mobil", "Saha"] },
      { code: "PLUSQORE LS100", slug: "ls100", title: "Yerel Sunucu", description: "Local server.", highlights: ["On-prem", "Yerel kurulum"] },
    ],
  },

  {
    id: "prolupus-drg",
    name: "PROLUPUS DRG",
    subtitle: "Ağ Geçidi Ürünleri (Radio Gateway Series)",
    description:
      "Radio gateway series designed for multi-protocol interop, dispatch integration and cloud/local modules.",
    anchors: ["2/4 channel", "SIP module", "Dispatch", "Cloud", "Local record"],
    models: [
      { code: "DRG-102", slug: "drg-102", title: "2 Kanallı Telsiz Ağ Geçidi", description: "2-channel radio gateway.", highlights: ["2 kanal", "Interop"] },
      { code: "DRG-104", slug: "drg-104", title: "4 Kanallı Telsiz Ağ Geçidi", description: "4-channel radio gateway.", highlights: ["4 kanal", "Interop"] },
      { code: "DRG-SIPS", slug: "drg-sips", title: "IP Telefon Modülü", description: "SIP telephony module.", highlights: ["SIP"] },
      { code: "DRG-DISP", slug: "drg-disp", title: "Sevk Konsolu Uygulaması", description: "Dispatch console app.", highlights: ["Sevk"] },
      { code: "DRG-CLSV", slug: "drg-clsv", title: "Bulut Sunucu Modülü", description: "Cloud server module.", highlights: ["Cloud"] },
      { code: "DRG-LOCR", slug: "drg-locr", title: "Yerel Kayıt Modülü", description: "Local recording module.", highlights: ["Yerel kayıt"] },
    ],
  },

  {
    id: "prolupus-brh",
    name: "PROLUPUS BRH",
    subtitle: "Telsiz Anons Ürünleri (Radio Announcement)",
    description:
      "Radio announcement devices optimized for operational broadcast and optional power resilience.",
    anchors: ["60W / 200W", "Battery option", "Broadcast"],
    models: [
      { code: "BRH-60", slug: "brh-60", title: "Telsiz Anons Cihazı, 60W", description: "60W announcement.", highlights: ["60W"] },
      { code: "BRH-200", slug: "brh-200", title: "Telsiz Anons Cihazı, 200W", description: "200W announcement.", highlights: ["200W"] },
      { code: "BRH-BAT60", slug: "brh-bat60", title: "BRH-60 Akü Opsiyonu", description: "Battery option for BRH-60.", highlights: ["Akü opsiyon"] },
      { code: "BRH-BAT200", slug: "brh-bat200", title: "BRH-200 Akü Opsiyonu", description: "Battery option for BRH-200.", highlights: ["Akü opsiyon"] },
      { code: "BRH-PTT", slug: "brh-ptt", title: "Yayın Özellikli Anons", description: "Broadcast-capable variant.", highlights: ["Yayın"] },
    ],
  },

  {
    id: "prolupus-rrc",
    name: "Prolupus RRC",
    subtitle: "Röle Takip Platformu",
    description:
      "Relay monitoring platform for distributed infrastructure visibility and management.",
    anchors: ["RTU", "Management app"],
    models: [
      { code: "RRC-RTU", slug: "rrc-rtu", title: "Uzak Terminal Ünitesi", description: "Remote terminal unit.", highlights: ["RTU"] },
      { code: "RRC-DISP", slug: "rrc-disp", title: "Röle Yönetim Uygulaması", description: "Relay management app.", highlights: ["Yönetim"] },
    ],
  },

  {
    id: "prolupus-eed",
    name: "PROLUPUS EED",
    subtitle: "Acil Çıkış Sistemi",
    description:
      "Emergency exit system devices and sensors for controlled egress workflows.",
    anchors: ["Main device", "Impact sensor", "Keypad"],
    models: [
      { code: "EED-MAIN", slug: "eed-main", title: "Acil Çıkış Sistemi Cihazı", description: "Main device.", highlights: ["Ana cihaz"] },
      { code: "EED-IMPA", slug: "eed-impa", title: "Darbe Sensörü", description: "Impact sensor.", highlights: ["Darbe sensörü"] },
      { code: "EED-KEYP", slug: "eed-keyp", title: "Numeratör", description: "Keypad/numerator.", highlights: ["Numeratör"] },
    ],
  },

  {
    id: "prolupus-mvlt",
    name: "PROLUPUS MVLT",
    subtitle: "Kanal Çoklayıcı Cihazı",
    description:
      "Channel multiplexer devices (wall/rack) for operational channel aggregation.",
    anchors: ["2/4 channel", "Wall / Rack"],
    models: [
      { code: "MVLT-2", slug: "mvlt-2", title: "Duvar Tipi 2 Kanallı", description: "Wall type 2-channel.", highlights: ["2 kanal", "Duvar tipi"] },
      { code: "MVLT-4", slug: "mvlt-4", title: "Duvar Tipi 4 Kanallı", description: "Wall type 4-channel.", highlights: ["4 kanal", "Duvar tipi"] },
      { code: "MVLT-2R", slug: "mvlt-2r", title: "Rack Tipi 2 Kanallı", description: "Rack type 2-channel.", highlights: ["2 kanal", "Rack tipi"] },
      { code: "MVLT-4R", slug: "mvlt-4r", title: "Rack Tipi 4 Kanallı", description: "Rack type 4-channel.", highlights: ["4 kanal", "Rack tipi"] },
    ],
  },

  {
    id: "blurad",
    name: "BLURAD",
    subtitle: "Yerli Telsiz Ürün Grubu",
    description:
      "Handheld, base station and repeater product groups designed for local operational requirements.",
    anchors: ["Handheld", "Base station", "Repeater"],
    models: [
      { code: "BP100 Serisi", slug: "bp100", title: "PMR El Telsiz Grubu", description: "PMR handheld group.", highlights: ["PMR"] },
      { code: "BP200 Serisi", slug: "bp200", title: "Analog El Telsiz Grubu", description: "Analog handheld group.", highlights: ["Analog"] },
      { code: "BP300 Serisi", slug: "bp300", title: "Sayısal El Telsiz Grubu", description: "Digital handheld group.", highlights: ["Sayısal"] },
      { code: "BP400 Serisi", slug: "bp400", title: "Orman Bandı El Telsiz Grubu", description: "Forest band handheld group.", highlights: ["Orman bandı"] },

      { code: "BM200 Serisi", slug: "bm200", title: "Analog Sabit Merkez Grubu", description: "Analog base station.", highlights: ["Analog"] },
      { code: "BM300 Serisi", slug: "bm300", title: "Sayısal Sabit Merkez Grubu", description: "Digital base station.", highlights: ["Sayısal"] },
      { code: "BM400 Serisi", slug: "bm400", title: "Orman Bandı Sabit Merkez Grubu", description: "Forest band base station.", highlights: ["Orman bandı"] },

      { code: "BR310", slug: "br310", title: "Sayısal Rack Tipi (3U), Ekranlı Telsiz Rölesi", description: "Digital rack repeater (3U).", highlights: ["Rack 3U", "Ekranlı"] },
      { code: "BR320", slug: "br320", title: "Sayısal Rack Tipi (1U), Ekranlı Telsiz Rölesi", description: "Digital rack repeater (1U).", highlights: ["Rack 1U", "Ekranlı"] },
      { code: "BR330", slug: "br330", title: "Sayısal Duvar Tipi Telsiz Rölesi", description: "Digital wall repeater.", highlights: ["Duvar tipi"] },
      { code: "BR400", slug: "br400", title: "Orman Bandı Röle Grubu", description: "Forest band repeater group.", highlights: ["Orman bandı"] },
    ],
  },
];

export function getPlatforms() {
  return PLATFORMS;
}

export function getPlatform(id: string) {
  return PLATFORMS.find((p) => p.id === (id as PlatformId));
}

export function getPlatformModel(platformId: string, modelSlug: string) {
  const p = getPlatform(platformId);
  if (!p) return undefined;
  return p.models.find((m) => m.slug === modelSlug.toLowerCase());
}
