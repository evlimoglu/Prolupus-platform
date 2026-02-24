import type { Locale } from "@/lib/seo/site";

export type IndustryKey = "guvenlik" | "polis-kamu" | "havalimani-lojistik" | "fabrika";

type IndustryPack = {
  title: string;
  description: string;
  keywords: string[];
  // Teknik FAQ (fiyat yok)
  faq: { q: string; a: string }[];
};

function pick<T>(locale: Locale, packs: Record<string, T>): T {
  return packs[locale] ?? packs["en"] ?? Object.values(packs)[0];
}

export function industryContent(locale: Locale, key: IndustryKey): IndustryPack {
  const packs: Record<IndustryKey, Record<string, IndustryPack>> = {
    "guvenlik": {
      tr: {
        title: "Güvenlik Firmaları İçin Telsiz Kayıt Sistemi",
        description:
          "Güvenlik operasyonları için VHF/UHF ve IP telsiz konuşmalarında çok kanallı kayıt, zaman senkronu ve doğrulama odaklı mühendislik yaklaşımı.",
        keywords: ["güvenlik telsiz kayıt", "VHF", "UHF", "IP radyo kayıt", "audit trail", "validation workflow"],
        faq: [
          { q: "Saha operasyonlarında kayıt mimarisinde kritik nokta nedir?", a: "Süreklilik (partial outage toleransı), doğru kanal eşleme, zaman senkronu (GPS/NTP/PTP) ve denetim izi (audit trail) birlikte tasarlanmalıdır." },
          { q: "RF capture mı IP gateway mi?", a: "Altyapıya göre. RF capture analog kaynaklarda; IP gateway ise metadata deterministikliği ve ağ güvenliği/segmentasyonu avantajı sağlar." },
          { q: "Zaman senkronu neden şart?", a: "Olay korelasyonu ve doğrulama workflow’ları için. Zaman drift’i, arama ve raporlama doğruluğunu düşürür." },
        ],
      },
      en: {
        title: "Radio Recording for Security Operations",
        description:
          "Engineering reference for security operations: multi-channel VHF/UHF and IP radio logging with time alignment and validation-first posture.",
        keywords: ["radio voice logger for security", "VHF UHF recording", "IP radio recording", "audit trail", "validation"],
        faq: [
          { q: "What is the primary design constraint in security ops?", a: "Continuity under partial failures, deterministic channel labeling, time alignment (GPS/NTP/PTP), and auditable export workflows." },
          { q: "RF capture vs IP gateway?", a: "Depends on infrastructure. IP gateway often provides richer metadata; RF capture fits analog acquisition paths." },
          { q: "Why does time sync matter?", a: "Accurate incident correlation and integrity validation depend on stable timestamps across systems." },
        ],
      },
      de: {
        title: "Funkaufzeichnung für Sicherheitsdienste",
        description:
          "Technische Referenz: mehrkanalige VHF/UHF- und IP-Funkaufzeichnung mit Zeitsynchronisation und Validierungs-Workflow.",
        keywords: ["Funkaufzeichnung Sicherheit", "VHF UHF", "IP Funk Recorder", "Audit Trail", "Validierung"],
        faq: [
          { q: "Was ist die wichtigste technische Anforderung?", a: "Betriebskontinuität, konsistentes Channel-Mapping, Zeitsynchronisation (GPS/NTP/PTP) und nachvollziehbare Export-Prozesse." },
          { q: "RF-Capture oder IP-Gateway?", a: "Infrastrukturabhängig: IP-Gateway liefert oft bessere Metadaten; RF-Capture passt zu analogen Pfaden." },
          { q: "Warum ist Zeitsynchronisation kritisch?", a: "Für Ereigniskorrelation und Integritätsprüfung – Drift verschlechtert Suche und Reporting." },
        ],
      },
      ru: {
        title: "Запись радиопереговоров для охраны и безопасности",
        description:
          "Инженерная справка: многоканальная запись VHF/UHF и IP-радио с синхронизацией времени и верификацией.",
        keywords: ["радио логгер охрана", "VHF UHF запись", "IP запись радиосвязи", "audit trail", "валидация"],
        faq: [
          { q: "Что является главным инженерным ограничением?", a: "Непрерывность при частичных отказах, корректное сопоставление каналов, синхронизация времени (GPS/NTP/PTP) и проверяемый экспорт." },
          { q: "RF capture или IP gateway?", a: "Зависит от инфраструктуры: IP gateway даёт больше метаданных; RF capture подходит для аналогового тракта." },
          { q: "Зачем нужна синхронизация времени?", a: "Для корреляции событий и валидации целостности; дрейф ухудшает поиск и отчётность." },
        ],
      },
      ar: {
        title: "تسجيل الاتصالات اللاسلكية لعمليات الأمن",
        description:
          "مرجع هندسي: تسجيل متعدد القنوات لـ VHF/UHF وIP مع مزامنة الوقت ونهج تحقق/تدقيق بدون محتوى تسعير.",
        keywords: ["مسجل لاسلكي للأمن", "تسجيل VHF UHF", "تسجيل راديو عبر IP", "audit trail", "validation"],
        faq: [
          { q: "ما القيد الهندسي الأهم في عمليات الأمن؟", a: "استمرارية التشغيل مع الأعطال الجزئية، تسمية القنوات بدقة، مزامنة الوقت (GPS/NTP/PTP)، وتصدير قابل للتحقق مع سجل تدقيق." },
          { q: "RF capture أم IP gateway؟", a: "حسب البنية التحتية. IP gateway غالباً يوفر بيانات وصفية أفضل، بينما RF capture مناسب لمسارات الالتقاط التناظرية." },
          { q: "لماذا مزامنة الوقت مهمة؟", a: "لربط الأحداث والتحقق من سلامة التسجيل؛ الانحراف الزمني يضعف البحث والتقارير." },
        ],
      },
    },

    "polis-kamu": {
      tr: {
        title: "Polis ve Kamu Kurumları İçin Radyo Kayıt Çözümleri",
        description:
          "Kamu güvenliği telsiz trafiği için kayıt bütünlüğü, zaman referansı ve audit trail odaklı mühendislik sayfası (fiyat yok).",
        keywords: ["polis telsiz kayıt sistemi", "public safety radio logging", "integrity validation", "RBAC", "audit trail"],
        faq: [
          { q: "“Kanıt niteliği” teknik olarak ne gerektirir?", a: "Zaman referansı, doğrulama workflow’u, audit trail, erişim kontrolü (RBAC) ve kontrollü export süreçleri." },
          { q: "Export doğrulaması neden ayrı ele alınmalı?", a: "Çıktının tutarlılığı, tekrar üretilebilirliği ve denetlenebilirliği operasyonel bir süreçtir." },
          { q: "PTP mi NTP mi?", a: "Ağ desteği varsa PTP daha hassas olabilir; NTP daha yaygındır. Hedef doğruluk/korelasyon ihtiyacına göre seçilir." },
        ],
      },
      en: {
        title: "Radio Logging for Police & Public Sector",
        description:
          "Engineering reference for public safety: integrity posture, time references, audit trail and controlled export (no pricing).",
        keywords: ["police radio logging system", "integrity validation", "audit trail", "RBAC", "timestamp verification"],
        faq: [
          { q: "What does “evidence-grade” imply technically?", a: "Time reference + validation workflow + audit trail + RBAC + controlled export verification." },
          { q: "Why is export verification a separate topic?", a: "Outputs must be consistent, reproducible and auditable as an operational workflow." },
          { q: "PTP or NTP?", a: "PTP can be more precise with proper network support; NTP is widely deployed. Choose based on correlation requirements." },
        ],
      },
      de: {
        title: "Funkprotokollierung für Polizei & öffentliche Stellen",
        description:
          "Technische Referenz: Integrität, Zeitreferenz, Audit Trail, RBAC und kontrollierter Export (ohne Preisangaben).",
        keywords: ["Polizei Funk Aufnahme", "Integrität", "Audit Trail", "RBAC", "Zeitstempel Validierung"],
        faq: [
          { q: "Was bedeutet „evidence-grade“ technisch?", a: "Zeitreferenz, Validierungs-Workflow, Audit Trail, RBAC und kontrollierte Export-Verifikation." },
          { q: "Warum Export-Verifikation separat?", a: "Ausgaben müssen konsistent, reproduzierbar und auditierbar sein." },
          { q: "PTP oder NTP?", a: "PTP kann präziser sein (Netzwerkunterstützung nötig); NTP ist weit verbreitet." },
        ],
      },
      ru: {
        title: "Системы записи радиосвязи для полиции и госструктур",
        description:
          "Инженерная справка: целостность, эталон времени, audit trail, RBAC и контролируемый экспорт (без цен).",
        keywords: ["полиция запись радиосвязи", "integrity validation", "audit trail", "RBAC", "проверка меток времени"],
        faq: [
          { q: "Что значит «уровень доказательности»?", a: "Эталон времени, workflow валидации, audit trail, RBAC и проверяемый экспорт." },
          { q: "Почему экспорт проверяется отдельно?", a: "Выходные данные должны быть воспроизводимыми и аудируемыми как процесс." },
          { q: "PTP или NTP?", a: "PTP точнее при поддержке сети; NTP чаще встречается. Выбор зависит от требований корреляции." },
        ],
      },
      ar: {
        title: "تسجيل اتصالات الشرطة والقطاع العام",
        description:
          "مرجع هندسي: سلامة التسجيل، مرجع الوقت، سجل التدقيق، RBAC، وتصدير مضبوط مع التحقق (بدون أسعار).",
        keywords: ["تسجيل اتصالات الشرطة", "integrity validation", "audit trail", "RBAC", "timestamp verification"],
        faq: [
          { q: "ماذا يعني «مناسب للأدلة» تقنياً؟", a: "مرجع وقت + سير تحقق + سجل تدقيق + RBAC + تصدير مضبوط مع التحقق." },
          { q: "لماذا التحقق من التصدير موضوع مستقل؟", a: "المخرجات يجب أن تكون متسقة وقابلة لإعادة الإنتاج وقابلة للتدقيق كعملية تشغيلية." },
          { q: "PTP أم NTP؟", a: "PTP قد يكون أدق مع دعم الشبكة؛ NTP منتشر أكثر. يعتمد الاختيار على متطلبات ربط الأحداث." },
        ],
      },
    },

    "havalimani-lojistik": {
      tr: {
        title: "Havalimanı ve Lojistik İçin Telsiz Konuşma Kayıt Sistemi",
        description:
          "Yoğun operasyonlarda çok kanallı kayıt, indeksleme ve hızlı arama; zaman senkronu ile olay analizi için mühendislik yaklaşımı.",
        keywords: ["airport radio recording", "logistics voice logger", "multi-channel", "indexing", "query latency", "retention"],
        faq: [
          { q: "Yoğun trafikte en kritik tasarım noktası nedir?", a: "Paralel write-path, backpressure kontrolü ve indeksleme. Kayıt sürekliliği ve hızlı arama birlikte optimize edilir." },
          { q: "Retention/tiering neden önemlidir?", a: "Yüksek hacimde veri yönetimi; denetim ve operasyonel ihtiyaçlar doğrultusunda katmanlı saklama." },
          { q: "Hızlı arama hangi verilere dayanır?", a: "Metadata (kanal, zaman, etiket) ve indeks stratejisi. Query latency hedefleri operasyonel gereksinime göre belirlenir." },
        ],
      },
      en: {
        title: "Radio Recording for Airports & Logistics",
        description:
          "Engineering reference for high-throughput operations: multi-channel capture, indexing strategy and time alignment for incident review.",
        keywords: ["airport radio recording", "logistics radio voice logger", "multi-channel recording", "indexing", "retention tiering"],
        faq: [
          { q: "What is the critical design point under heavy traffic?", a: "Parallel write paths + backpressure + indexing. Continuity and fast retrieval must be co-optimized." },
          { q: "Why retention/tiering?", a: "High volume requires structured storage lifecycle aligned to audit and operational needs." },
          { q: "What enables fast search?", a: "Metadata + indexing strategy. Query latency targets follow operational requirements." },
        ],
      },
      de: {
        title: "Funkaufzeichnung für Flughäfen & Logistik",
        description:
          "Technische Referenz für hohen Durchsatz: mehrkanalige Aufnahme, Indexing und Zeitsynchronisation für Incident-Analyse.",
        keywords: ["Flughafen Funkaufzeichnung", "Logistik Voice Logger", "Mehrkanal", "Indexing", "Retention"],
        faq: [
          { q: "Worauf kommt es bei hohem Traffic an?", a: "Parallele Write-Paths, Backpressure und Indexing – Kontinuität und schnelle Suche zusammen optimieren." },
          { q: "Warum Retention/Tiering?", a: "Hohe Datenmengen benötigen einen Lebenszyklus passend zu Audit- und Betriebsanforderungen." },
          { q: "Was ermöglicht schnelle Suche?", a: "Metadaten + Indexstrategie; Latenzziele hängen vom Betrieb ab." },
        ],
      },
      ru: {
        title: "Запись радиосвязи для аэропортов и логистики",
        description:
          "Инженерная справка для высоких нагрузок: многоканальная запись, индексирование и синхронизация времени для анализа.",
        keywords: ["airport radio recording", "logistics voice logger", "многоканальная запись", "индексация", "retention"],
        faq: [
          { q: "Что критично при высокой нагрузке?", a: "Параллельные write-path, backpressure и индексирование — непрерывность и быстрый поиск оптимизируются вместе." },
          { q: "Зачем retention/tiering?", a: "Большие объёмы требуют жизненного цикла хранения, согласованного с аудитом и операциями." },
          { q: "Что даёт быстрый поиск?", a: "Метаданные и стратегия индексации; цели по задержке определяются операцией." },
        ],
      },
      ar: {
        title: "تسجيل اللاسلكي للمطارات واللوجستيات",
        description:
          "مرجع هندسي للأحمال العالية: تسجيل متعدد القنوات، فهرسة، ومزامنة وقت لتحليل الحوادث.",
        keywords: ["تسجيل راديو المطارات", "مسجل لوجستي", "تعدد القنوات", "indexing", "retention"],
        faq: [
          { q: "ما النقطة الحرجة تحت حركة كثيفة؟", a: "مسارات كتابة متوازية + backpressure + فهرسة. يجب تحسين الاستمرارية وسرعة الاسترجاع معاً." },
          { q: "لماذا retention/tiering؟", a: "الأحجام الكبيرة تحتاج دورة حياة تخزين متوافقة مع التدقيق واحتياجات التشغيل." },
          { q: "ما الذي يتيح البحث السريع؟", a: "البيانات الوصفية + استراتيجية الفهرسة، وأهداف زمن الاستجابة تحددها متطلبات التشغيل." },
        ],
      },
    },

    "fabrika": {
      tr: {
        title: "Fabrika İçi Telsiz Konuşma Kayıt Sistemi",
        description:
          "RF capture / IP gateway entegrasyonu, kanal eşleme, zaman senkronu ve doğrulama workflow’u ile fabrika içi operasyon kayıt mimarisi.",
        keywords: ["factory radio recording", "RF capture", "IP gateway", "channel mapping", "NTP", "PTP"],
        faq: [
          { q: "Fabrika içi kurulumda en sık hata nerede olur?", a: "Kanal eşleme/etiketleme ve zaman senkronu. Bu iki konu arama doğruluğunu doğrudan etkiler." },
          { q: "RF capture ile gürültü/kalite nasıl yönetilir?", a: "Topoloji, izolasyon, doğru giriş seviyeleri ve tutarlı sinyal zinciri ile." },
          { q: "IP gateway entegrasyonunda kritik nokta?", a: "Stream sürekliliği, metadata eşlemesi ve ağ segmentasyonu/güvenlik politikaları." },
        ],
      },
      en: {
        title: "Radio Recording for Factory Operations",
        description:
          "Engineering reference: RF capture / IP gateway integration, channel mapping, time sync and validation-first recording posture.",
        keywords: ["factory radio recording", "RF capture", "IP gateway integration", "channel mapping", "time synchronization"],
        faq: [
          { q: "Where do deployments fail most often?", a: "Channel labeling/mapping and time synchronization; both directly impact search and incident review." },
          { q: "How to manage RF capture quality?", a: "Topology + isolation + correct input levels and consistent signal chain." },
          { q: "Key risk in IP gateway integration?", a: "Stream continuity, metadata mapping, and network segmentation/security policies." },
        ],
      },
      de: {
        title: "Funkaufzeichnung für Fabrikbetrieb",
        description:
          "Technische Referenz: RF-Capture / IP-Gateway, Channel-Mapping, Zeitsynchronisation und Validierungs-Workflow.",
        keywords: ["Fabrik Funkaufzeichnung", "RF capture", "IP Gateway", "Channel Mapping", "Zeitsynchronisation"],
        faq: [
          { q: "Wo scheitern Deployments am häufigsten?", a: "Bei Channel-Mapping/Labeling und Zeitsynchronisation; beides beeinflusst Suche und Incident-Analyse." },
          { q: "Wie wird RF-Qualität gesichert?", a: "Topologie, Isolation, korrekte Pegel und konsistente Signalkette." },
          { q: "Hauptrisiko bei IP-Gateway?", a: "Stream-Kontinuität, Metadaten-Mapping und Netzsegmentierung/Security Policies." },
        ],
      },
      ru: {
        title: "Запись радиосвязи для заводских операций",
        description:
          "Инженерная справка: RF capture / IP gateway, сопоставление каналов, синхронизация времени и workflow валидации.",
        keywords: ["factory radio recording", "RF capture", "IP gateway", "channel mapping", "time sync"],
        faq: [
          { q: "Где чаще всего возникают проблемы внедрения?", a: "В сопоставлении/маркировке каналов и синхронизации времени — это напрямую влияет на поиск и разбор инцидентов." },
          { q: "Как обеспечить качество RF capture?", a: "Топология, изоляция, корректные уровни входа и стабильная сигнальная цепь." },
          { q: "Ключевой риск IP gateway?", a: "Непрерывность потоков, маппинг метаданных и сегментация/политики безопасности сети." },
        ],
      },
      ar: {
        title: "تسجيل اللاسلكي لعمليات المصانع",
        description:
          "مرجع هندسي: تكامل RF capture / IP gateway، تعيين القنوات، مزامنة الوقت، ونهج تحقق/تدقيق.",
        keywords: ["تسجيل لاسلكي للمصانع", "RF capture", "IP gateway", "channel mapping", "time synchronization"],
        faq: [
          { q: "أين يحدث الفشل غالباً في النشر؟", a: "تسمية/تعيين القنوات ومزامنة الوقت؛ كلاهما يؤثر مباشرة على البحث وتحليل الحوادث." },
          { q: "كيف نحسن جودة RF capture؟", a: "عبر التصميم الطوبولوجي، العزل، ضبط مستويات الإدخال، وسلسلة إشارة متسقة." },
          { q: "ما الخطر الأهم في IP gateway؟", a: "استمرارية التدفق، تعيين البيانات الوصفية، وتقسيم الشبكة/سياسات الأمن." },
        ],
      },
    },
  };

  return pick(locale, packs[key]);
}
