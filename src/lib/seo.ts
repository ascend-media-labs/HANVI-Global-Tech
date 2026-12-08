export interface SeoMetadata {
  title: string;
  description: string;
  keywords: string[];
  canonicalPath: string;
  image?: string;
  ogType?: "website" | "article" | "product";
}

export interface ServiceSeoItem extends SeoMetadata {
  id: string;
  name: string;
  category: string;
  standards: string;
  suitableFor: string;
  specifications?: { label: string; value: string }[];
}

export const SITE_CONFIG = {
  companyName: "HANVI GLOBAL TECH PVT LTD",
  shortName: "HANVI Global Tech",
  alternateNames: [
    "HANVI Global Tech",
    "HANVI GLOBAL TECH PVT LTD",
    "HANVI",
    "Hanvi Tech",
  ],
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, "") || "https://hanviglobaltech.com",
  defaultImage: "/hanvi-logo-horizontal.png",
  logoUrl: "/hanvi-logo.png",
  phone: "+91-9392673103",
  phoneDisplay: "+91 9392673103",
  email: "saie@hanviglobaltech.com",
  contactPerson: "Sourvi Saie Kumar",
  city: "Hyderabad",
  state: "Telangana",
  country: "IN",
  gaMeasurementId: (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() || "",
  gscVerificationToken: (import.meta.env.VITE_GSC_VERIFICATION as string | undefined)?.trim() || "",
} as const;

export const SITE_NAVIGATION_LINKS = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services & Products", path: "/services" },
  { name: "Clients", path: "/clients" },
  { name: "Alliance Partners", path: "/partners" },
  { name: "Why Choose Us", path: "/why-us" },
  { name: "Contact Us", path: "/contact" },
] as const;

export const PAGE_SEO: Record<string, SeoMetadata> = {
  home: {
    title: "HANVI GLOBAL TECH PVT LTD | Fire Alarm, Fire Hydrant, CCTV, Data Center & Smart Home Solutions",
    description:
      "HANVI GLOBAL TECH PVT LTD delivers turnkey Fire Alarm Systems, Fire Hydrant Networks, AI CCTV Surveillance, Cyber Security Data Center Design, Enterprise Networking & Smart Node Home Automation across Hyderabad, Telangana & India.",
    keywords: [
      "HANVI GLOBAL TECH PVT LTD",
      "HANVI Global Tech",
      "Fire Alarm System Hyderabad",
      "Fire Hydrant System Telangana",
      "CCTV Surveillance Solutions India",
      "Cyber Security Data Center Design",
      "Enterprise Network Communications",
      "Smart Node Home Automation",
      "Touch Switch Boards",
      "Turnkey Life Safety Systems",
    ],
    canonicalPath: "/",
    ogType: "website",
  },
  about: {
    title: "About Us | HANVI GLOBAL TECH PVT LTD — Enterprise Safety & IT Infrastructure",
    description:
      "Learn about HANVI GLOBAL TECH PVT LTD — our engineering mission, statutory certifications (NFPA, EN 54, NBC, TIA-942), and proven track record across government, healthcare, and enterprise campuses.",
    keywords: [
      "About HANVI GLOBAL TECH",
      "HANVI GLOBAL TECH PVT LTD",
      "Enterprise Safety Engineering Hyderabad",
      "Turnkey IT Infrastructure Company Telangana",
      "Sourvi Saie Kumar HANVI",
    ],
    canonicalPath: "/about",
    ogType: "website",
  },
  services: {
    title: "Services & Products | Fire Alarm, Hydrant, CCTV, Data Center & Smart Home — HANVI GLOBAL TECH",
    description:
      "Explore HANVI GLOBAL TECH's complete portfolio: Addressable Fire Alarm Systems, Fire Hydrant Systems, 4K AI CCTV Surveillance, Tier III/IV Data Centers, Cat6A/Fiber Networking & SIP Intercom, and Smart Node Touch Switch Boards.",
    keywords: [
      "HANVI Services",
      "HANVI Products",
      "Fire Safety Systems",
      "Addressable Fire Alarm",
      "Fire Hydrant Pump Skid",
      "IP CCTV Cameras",
      "Data Center Design",
      "Structured Cabling Cat6A",
      "Smart Touch Switch Boards",
    ],
    canonicalPath: "/services",
    ogType: "website",
  },
  clients: {
    title: "Our Clients | Government, Police, Healthcare & Enterprise — HANVI GLOBAL TECH PVT LTD",
    description:
      "Trusted by Telangana State Police, Apollo Hospitals, Central Warehousing Corporation, Sri Sathya Sai Sanjeevani, KUDA Warangal, and leading enterprises across India.",
    keywords: [
      "HANVI Global Tech Clients",
      "Telangana Police CCTV Fire Safety",
      "Apollo Hospitals Infrastructure Partner",
      "Central Warehousing Corporation Fire Safety",
      "Enterprise Security Projects India",
    ],
    canonicalPath: "/clients",
    ogType: "website",
  },
  partners: {
    title: "Technology Partners | SonicWall, CP Plus, HP, CommScope, Netgear — HANVI GLOBAL TECH",
    description:
      "HANVI GLOBAL TECH PVT LTD collaborates with global OEMs including SonicWall, CP Plus, HP, CommScope, Netgear, and Extreme Networks for certified enterprise deployments.",
    keywords: [
      "HANVI Alliance Partners",
      "SonicWall Partner Hyderabad",
      "CP Plus CCTV Partner",
      "CommScope Structured Cabling",
      "Extreme Networks Partner India",
      "Netgear Enterprise Partner",
    ],
    canonicalPath: "/partners",
    ogType: "website",
  },
  "why-us": {
    title: "Why Choose HANVI GLOBAL TECH | Certified Turnkey Engineering & 24/7 Support",
    description:
      "Discover why enterprises and government agencies choose HANVI GLOBAL TECH PVT LTD: NFPA/NBC/TIA-942 compliance, zero-downtime execution, OEM-certified hardware, and 24/7 support.",
    keywords: [
      "Why Choose HANVI GLOBAL TECH",
      "Certified Fire Safety Contractor",
      "Turnkey Data Center Engineering",
      "24/7 Enterprise Support Hyderabad",
    ],
    canonicalPath: "/why-us",
    ogType: "website",
  },
  contact: {
    title: "Contact Us | Request Site Inspection & Quote — HANVI GLOBAL TECH PVT LTD",
    description:
      "Contact HANVI GLOBAL TECH PVT LTD (+91 9392673103 | saie@hanviglobaltech.com) for enterprise project inquiries, fire safety audits, CCTV surveys, data center design, and smart home automation.",
    keywords: [
      "Contact HANVI GLOBAL TECH",
      "HANVI Global Tech Phone Number",
      "saie@hanviglobaltech.com",
      "Fire Safety Quote Hyderabad",
      "CCTV Site Inspection Telangana",
    ],
    canonicalPath: "/contact",
    ogType: "website",
  },
};

export const SERVICE_SEO: Record<string, ServiceSeoItem> = {
  "fire-alarm": {
    id: "fire-alarm",
    name: "Fire Alarm System",
    category: "Life Safety & Early Warning",
    title: "Fire Alarm System | Addressable FACP, Smoke & Heat Detectors — HANVI GLOBAL TECH",
    description:
      "Intelligent addressable & conventional Fire Alarm Systems by HANVI GLOBAL TECH PVT LTD. Multi-criteria optical smoke detectors, FACP panels, voice evacuation & NFPA 72 / EN 54 / NBC 2016 compliance.",
    keywords: [
      "Fire Alarm System",
      "Addressable Fire Alarm System",
      "Fire Alarm Control Panel FACP",
      "Optical Smoke Detector",
      "Heat Detector",
      "Multi-Criteria Fire Sensor",
      "Voice Evacuation System",
      "Manual Call Point MCP",
      "NFPA 72 Fire Alarm",
      "EN 54 Fire Detection",
      "NBC 2016 Fire Alarm Compliance",
      "HANVI Fire Alarm System",
    ],
    canonicalPath: "/services/fire-alarm",
    image: "/services/ref-fire-alarm.jpg",
    ogType: "product",
    standards: "NFPA 72, EN 54, BIS & NBC Compliant",
    suitableFor: "Commercial Towers, SEZs, Hospitals, Tech Parks & Residential Apartments",
  },
  "fire-hydrant": {
    id: "fire-hydrant",
    name: "Fire Hydrant System",
    category: "Hydraulic Fire Suppression",
    title: "Fire Hydrant System | Booster Pumps, Wet/Dry Risers & Sprinklers — HANVI GLOBAL TECH",
    description:
      "Industrial Fire Hydrant & Sprinkler Systems engineered by HANVI GLOBAL TECH PVT LTD. Electric, diesel & jockey pump skids, MS C-Class risers, landing valves & NFPA 13/14 / IS 3844 compliance.",
    keywords: [
      "Fire Hydrant System",
      "Fire Hydrant Pump Skid",
      "Diesel Standby Fire Pump",
      "Jockey Booster Pump",
      "Wet Riser Dry Riser System",
      "Fire Sprinkler System",
      "Landing Valve & Hose Reel",
      "Hydrostatic Pressure Testing",
      "IS 3844 Fire Hydrant",
      "NFPA 13 14 Fire Protection",
      "HANVI Fire Hydrant System",
    ],
    canonicalPath: "/services/fire-hydrant",
    image: "/services/ref-fire-hydrant.jpg",
    ogType: "product",
    standards: "NFPA 13 & 14, IS 3844, NBC Fire Safety Norms",
    suitableFor: "Manufacturing Plants, Warehouses, High-Rise Buildings & Infrastructure Hubs",
  },
  "cctv-surveillance": {
    id: "cctv-surveillance",
    name: "CCTV Surveillance",
    category: "Enterprise Physical Security",
    title: "CCTV Surveillance | 4K AI IP Cameras, NVR & Perimeter Security — HANVI GLOBAL TECH",
    description:
      "Enterprise 4K UHD IP CCTV Surveillance by HANVI GLOBAL TECH PVT LTD. Starlight night vision dome, bullet & PTZ cameras, AI perimeter & ANPR analytics, RAID-6 NVR & NDAA-compliant hardware.",
    keywords: [
      "CCTV Surveillance",
      "4K IP CCTV Camera",
      "AI Video Analytics CCTV",
      "PTZ Dome Bullet Camera",
      "Starlight Night Vision Camera",
      "ANPR License Plate Recognition",
      "Enterprise NVR RAID-6",
      "NDAA Compliant CCTV",
      "ONVIF IP Camera",
      "Command Center Video Wall",
      "HANVI CCTV Surveillance",
    ],
    canonicalPath: "/services/cctv-surveillance",
    image: "/services/ref-cctv.jpg",
    ogType: "product",
    standards: "ONVIF Profile S/G/T, NDAA Compliant Hardware, IP67 Weatherproof",
    suitableFor: "Corporate Campuses, Banks, Retail Chains, Gated Communities & Smart Cities",
  },
  "data-center": {
    id: "data-center",
    name: "Cyber Security Data Center Design",
    category: "Mission-Critical IT Infrastructure",
    title: "Cyber Security Data Center Design | Tier III/IV, PAC & Clean Agent — HANVI GLOBAL TECH",
    description:
      "Turnkey Cyber Security Data Center Design by HANVI GLOBAL TECH PVT LTD. Tier III & IV server rooms, 2N UPS, In-Row PAC cold aisle containment, FM-200/Novec fire suppression & TIA-942 compliance.",
    keywords: [
      "Cyber Security Data Center Design",
      "Tier III Tier IV Data Center",
      "Turnkey Server Room Design",
      "Precision Air Conditioning PAC",
      "Cold Hot Aisle Containment",
      "2N Redundant UPS System",
      "FM-200 Novec Fire Suppression",
      "Zero-Trust Data Center Security",
      "TIA-942 Data Center Standard",
      "ISO 27001 Server Room",
      "HANVI Data Center Design",
    ],
    canonicalPath: "/services/data-center",
    image: "/services/ref-data-center.jpg",
    ogType: "product",
    standards: "TIA-942, Uptime Institute Standards, ISO 27001 Security",
    suitableFor: "Enterprise IT, FinTech, Cloud Providers, Telecom Hubs & Government SEZs",
  },
  "networking-intercom": {
    id: "networking-intercom",
    name: "Network Communications & Intercom Solutions",
    category: "Structured Cabling & Communications",
    title: "Network Communications & Intercom | Cat6A, Fiber, WiFi 6/7 & SIP — HANVI GLOBAL TECH",
    description:
      "Enterprise Network Communications & IP SIP Intercom Solutions by HANVI GLOBAL TECH PVT LTD. 10G/40G fiber backbones, Cat6A structured cabling, L2/L3 PoE+ switches, WiFi 6/7 & Fluke DSX-8000 certification.",
    keywords: [
      "Network Communications",
      "Intercom Solutions",
      "Cat6A Structured Cabling",
      "10G 40G Fiber Optic Backbone",
      "Managed L2 L3 PoE+ Switches",
      "Enterprise WiFi 6 WiFi 7",
      "SIP IP Video Door Phone",
      "Digital PA Voice Broadcast",
      "Fluke DSX-8000 Certified Cabling",
      "TIA EIA 568 Networking",
      "HANVI Networking Intercom",
    ],
    canonicalPath: "/services/networking-intercom",
    image: "/services/ref-networking.jpg",
    ogType: "product",
    standards: "TIA/EIA-568-C, IEEE 802.3 Ethernet, SIP 2.0 Protocols",
    suitableFor: "Corporate Offices, Educational Campuses, Gated Communities & Tech Centers",
  },
  "smart-home": {
    id: "smart-home",
    name: "Smart Node Home Automation & Touch Switch Boards",
    category: "Luxury IoT & Building Automation",
    title: "Smart Node Home Automation & Touch Switch Boards | Zigbee, WiFi & Voice — HANVI GLOBAL TECH",
    description:
      "Luxury Smart Node Home Automation & Capacitive Glass Touch Switch Boards by HANVI GLOBAL TECH PVT LTD. Retrofit smart nodes, Dual WiFi & Zigbee 3.0, Alexa & Google Home voice control.",
    keywords: [
      "Smart Node Home Automation",
      "Touch Switch Boards",
      "Capacitive Glass Touch Switch",
      "Retrofit Smart Home Nodes",
      "Zigbee 3.0 Home Automation",
      "WiFi Smart Switch Panel",
      "Alexa Google Home Automation",
      "Motorized Curtain Control",
      "Smart Lighting Scene Control",
      "BIS CE RoHS Smart Switches",
      "HANVI Smart Home Automation",
    ],
    canonicalPath: "/services/smart-home",
    image: "/services/ref-smart-home.jpg",
    ogType: "product",
    standards: "BIS Certified, CE, RoHS Compliant, Secure 128-bit IoT Encryption",
    suitableFor: "Luxury Villas, Premium Apartments, Executive Suites & Boutique Hotels",
  },
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let gaInitialized = false;

export function initGoogleAnalytics(): void {
  if (typeof window === "undefined" || gaInitialized) return;
  const measurementId = SITE_CONFIG.gaMeasurementId;
  if (!measurementId) return;

  gaInitialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { send_page_view: false });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export function trackPageView(path: string, title: string): void {
  if (typeof window === "undefined" || !SITE_CONFIG.gaMeasurementId || !window.gtag) return;
  window.gtag("event", "page_view", {
    page_path: path,
    page_title: title,
    page_location: `${SITE_CONFIG.siteUrl}${path}`,
  });
}

function upsertMeta(attrName: "name" | "property", attrValue: string, content: string): void {
  if (typeof document === "undefined") return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string): void {
  if (typeof document === "undefined") return;
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function applyGoogleSiteVerification(): void {
  if (SITE_CONFIG.gscVerificationToken) {
    upsertMeta("name", "google-site-verification", SITE_CONFIG.gscVerificationToken);
  }
}

function buildStructuredData(
  meta: SeoMetadata,
  service?: ServiceSeoItem,
  specifications?: { label: string; value: string }[],
): Record<string, unknown> {
  const fullUrl = `${SITE_CONFIG.siteUrl}${meta.canonicalPath}`;
  const imageUrl = `${SITE_CONFIG.siteUrl}${meta.image || SITE_CONFIG.defaultImage}`;

  const organizationNode = {
    "@type": "Organization",
    "@id": `${SITE_CONFIG.siteUrl}/#organization`,
    name: SITE_CONFIG.companyName,
    alternateName: SITE_CONFIG.alternateNames,
    url: SITE_CONFIG.siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.logoUrl}`,
    },
    image: imageUrl,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.city,
      addressRegion: SITE_CONFIG.state,
      addressCountry: SITE_CONFIG.country,
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "State", name: "Telangana" },
      { "@type": "City", name: "Hyderabad" },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.phone,
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Telugu", "Hindi"],
    },
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.siteUrl}/#website`,
    url: SITE_CONFIG.siteUrl,
    name: SITE_CONFIG.companyName,
    alternateName: SITE_CONFIG.shortName,
    publisher: { "@id": `${SITE_CONFIG.siteUrl}/#organization` },
    inLanguage: "en-IN",
  };

  const siteNavNode = {
    "@type": "ItemList",
    "@id": `${SITE_CONFIG.siteUrl}/#sitenavigation`,
    name: "Primary Navigation",
    itemListElement: SITE_NAVIGATION_LINKS.map((item, idx) => ({
      "@type": "SiteNavigationElement",
      position: idx + 1,
      name: item.name,
      url: `${SITE_CONFIG.siteUrl}${item.path}`,
    })),
  };

  const breadcrumbs: { name: string; item: string }[] = [
    { name: "Home", item: `${SITE_CONFIG.siteUrl}/` },
  ];

  if (service) {
    breadcrumbs.push({ name: "Services", item: `${SITE_CONFIG.siteUrl}/services` });
    breadcrumbs.push({ name: service.name, item: fullUrl });
  } else if (meta.canonicalPath !== "/") {
    const navMatch = SITE_NAVIGATION_LINKS.find((n) => n.path === meta.canonicalPath);
    breadcrumbs.push({ name: navMatch?.name || meta.title, item: fullUrl });
  }

  const breadcrumbNode = {
    "@type": "BreadcrumbList",
    "@id": `${fullUrl}#breadcrumb`,
    itemListElement: breadcrumbs.map((b, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: b.name,
      item: b.item,
    })),
  };

  const graph: Record<string, unknown>[] = [
    organizationNode,
    websiteNode,
    siteNavNode,
    breadcrumbNode,
  ];

  if (service) {
    graph.push({
      "@type": ["Service", "Product"],
      "@id": `${fullUrl}#service`,
      name: service.name,
      description: service.description,
      category: service.category,
      image: imageUrl,
      url: fullUrl,
      brand: {
        "@type": "Brand",
        name: SITE_CONFIG.companyName,
      },
      provider: { "@id": `${SITE_CONFIG.siteUrl}/#organization` },
      areaServed: { "@type": "Country", name: "India" },
      audience: {
        "@type": "Audience",
        audienceType: service.suitableFor,
      },
      additionalProperty: (specifications || []).map((spec) => ({
        "@type": "PropertyValue",
        name: spec.label,
        value: spec.value,
      })),
    });
  } else if (meta.canonicalPath === "/" || meta.canonicalPath === "/services") {
    graph.push({
      "@type": "ItemList",
      "@id": `${SITE_CONFIG.siteUrl}/#services-list`,
      name: "HANVI GLOBAL TECH Services & Products",
      itemListElement: Object.values(SERVICE_SEO).map((s, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: s.name,
        url: `${SITE_CONFIG.siteUrl}${s.canonicalPath}`,
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function applyPageSeo(
  meta: SeoMetadata,
  service?: ServiceSeoItem,
  specifications?: { label: string; value: string }[],
): void {
  if (typeof document === "undefined") return;

  const fullUrl = `${SITE_CONFIG.siteUrl}${meta.canonicalPath}`;
  const imageUrl = `${SITE_CONFIG.siteUrl}${meta.image || SITE_CONFIG.defaultImage}`;

  document.title = meta.title;

  upsertMeta("name", "description", meta.description);
  upsertMeta("name", "keywords", meta.keywords.join(", "));
  upsertMeta("name", "author", SITE_CONFIG.companyName);
  upsertMeta("name", "robots", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");

  upsertLink("canonical", fullUrl);

  upsertMeta("property", "og:site_name", SITE_CONFIG.companyName);
  upsertMeta("property", "og:locale", "en_IN");
  upsertMeta("property", "og:type", meta.ogType || "website");
  upsertMeta("property", "og:title", meta.title);
  upsertMeta("property", "og:description", meta.description);
  upsertMeta("property", "og:url", fullUrl);
  upsertMeta("property", "og:image", imageUrl);

  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", meta.title);
  upsertMeta("name", "twitter:description", meta.description);
  upsertMeta("name", "twitter:image", imageUrl);

  applyGoogleSiteVerification();

  let jsonLdEl = document.getElementById("hanvi-seo-jsonld") as HTMLScriptElement | null;
  if (!jsonLdEl) {
    jsonLdEl = document.createElement("script");
    jsonLdEl.id = "hanvi-seo-jsonld";
    jsonLdEl.type = "application/ld+json";
    document.head.appendChild(jsonLdEl);
  }
  jsonLdEl.textContent = JSON.stringify(buildStructuredData(meta, service, specifications));

  trackPageView(meta.canonicalPath, meta.title);
}
