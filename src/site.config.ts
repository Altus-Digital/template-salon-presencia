/**
 * Configuración del sitio — Salón EXPRESS ($3,500).
 * One-pager con servicios destacados, reservas, galería y testimonios.
 * Identidad: Noir & Or Atelier (salón premium femenino, Polanco CDMX).
 */

export type ServiceItem = {
  name: string;
  description: string;
  price: string;         // "$850" o "$3,500-$5,500"
  duration?: string;     // "60 min"
  tags?: ("popular" | "nuevo" | "signature" | "bridal")[];
  imageUrl?: string;
};

export type ServiceCategory = {
  title: string;
  icon: string;
  items: ServiceItem[];
};

export type WhyUsItem = {
  title: string;
  description: string;
  icon: string;
};

export type Testimonial = {
  name: string;
  text: string;
  rating: number;
  source?: string;
};

export type BusinessHours = {
  label: string;
  hours: string;
};

export type FAQ = {
  question: string;
  answer: string;
};

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
};

export type TeamMember = {
  slug: string;
  name: string;
  role: string;           // "Color Specialist"
  years: number;
  specialties: string[];
  instagram: string;      // "@isabela.color"
  bio: string;
  photoUrl: string;
};

export type Integrations = {
  booking: {
    provider: "fresha" | "calendly" | "custom";
    freshaUrl: string;
  };
  payments: {
    stripePublishableKey: string;
    shopifyStoreUrl: string;
  };
  analytics: {
    googleAnalyticsId: string;
    metaPixelId: string;
  };
  social: {
    instagram: string;
    instagramEmbedId: string;
    facebook: string;
  };
};

export type SiteConfig = {
  business: {
    name: string;
    tagline: string;
    shortDescription: string;
    logoUrl?: string;
    yearsExperience?: number;
    cuisineType: string;           // legacy key — se usa como "categoría" visible en Hero (ej. "Atelier de belleza")
    priceRange: string;            // "$$" | "$$$"
  };
  legal: {
    companyLegalName: string;
    rfc?: string;
    privacyContactEmail: string;
  };
  theme: {
    brand: string;
    brandDark: string;
    brandLight: string;
    accent: string;
  };
  contact: {
    whatsapp: string;
    whatsappDisplay: string;
    phone: string;
    email: string;
    address: string;
    googleMapsEmbed: string;
    googleMapsLink: string;
    opentableUrl?: string;         // legacy — no se usa en salón
  };
  philosophy?: {
    eyebrow: string;
    title: string;
    body: string;
    imageUrl: string;
    ctaLabel: string;
  };
  hours: BusinessHours[];
  services: ServiceCategory[];      // antes "menu"
  whyUs: WhyUsItem[];
  team: TeamMember[];               // antes "chef"
  gallery: string[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  stats: Stat[];
  reservations: {
    enabled: boolean;
    minGuests: number;              // reinterpretado como "clientes por cita" (casi siempre 1)
    maxGuests: number;
    advanceHours: number;
    policyText: string;
  };
  integrations: Integrations;
  social: {
    facebook?: string;
    instagram?: string;
    tiktok?: string;
  };
};

export const siteConfig: SiteConfig = {
  business: {
    name: "Noir & Or Atelier",
    tagline: "Belleza hecha a tu medida",
    shortDescription:
      "Atelier de belleza en Polanco. Color, cortes, tratamientos, manicure, facial y maquillaje. Ocho años creando rituales a medida para mujeres que no se conforman.",
    yearsExperience: 8,
    cuisineType: "Atelier de belleza · Polanco",
    priceRange: "$$$",
  },
  legal: {
    companyLegalName: "Noir & Or Atelier S.A. de C.V.",
    rfc: "NOA000000XX0",
    privacyContactEmail: "privacidad@noiretor.mx",
  },
  theme: {
    brand: "#1a1a1a",
    brandDark: "#000000",
    brandLight: "#3d3d3d",
    accent: "#b89d62",
  },
  contact: {
    whatsapp: "525512345678",
    whatsappDisplay: "+52 55 1234 5678",
    phone: "55 1234 5678",
    email: "hola@noiretor.mx",
    address: "Av. Presidente Masaryk 407, Polanco, CDMX",
    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.2!2d-99.198!3d19.433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDI1JzU5LjIiTiA5OcKwMTEnNDguMCJX!5e0!3m2!1ses!2smx!4v1700000000000",
    googleMapsLink: "https://maps.google.com/?q=Masaryk+407+Polanco+CDMX",
  },
  philosophy: {
    eyebrow: "Un",
    title: "Ritual a tu Medida",
    body: "Cada cabello, cada piel, cada mano tiene su propia historia. En Noir & Or no creemos en fórmulas: escuchamos primero. Diseñamos después. Llevamos ocho años creando rituales a medida para que salgas sintiéndote como tú — solo mejor.",
    imageUrl: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&q=80",
    ctaLabel: "Reserva tu Ritual",
  },
  hours: [
    { label: "Lun - Vie", hours: "10:00 AM – 8:00 PM" },
    { label: "Sábado", hours: "9:00 AM – 8:00 PM" },
    { label: "Domingo", hours: "10:00 AM – 5:00 PM" },
  ],
  services: [
    {
      title: "Corte & Styling",
      icon: "scissors",
      items: [
        { name: "Corte de autor", description: "Consulta + corte personalizado según tu rostro y estilo.", price: "$850", duration: "60 min", tags: ["signature"] },
        { name: "Corte + brushing", description: "Corte y acabado en blow-out con productos premium.", price: "$950", duration: "75 min", tags: ["popular"] },
        { name: "Blowout", description: "Secado profesional con volumen y brillo de larga duración.", price: "$550", duration: "45 min", tags: ["popular"] },
        { name: "Peinado de evento", description: "Updo o semi-recogido para ocasión especial.", price: "$1,200", duration: "90 min" },
      ],
    },
    {
      title: "Color",
      icon: "palette",
      items: [
        { name: "Balayage", description: "Técnica francesa, transición natural y lived-in color.", price: "$3,500 – $5,500", duration: "3 – 4 h", tags: ["signature", "popular"] },
        { name: "Color global", description: "Aplicación uniforme. Incluye tratamiento de brillo.", price: "$1,800 – $2,800", duration: "2 h" },
        { name: "Mechas", description: "Foils tradicionales, reflejos o baby lights.", price: "$2,400", duration: "2.5 h" },
        { name: "Color correction", description: "Consulta previa obligatoria. Restauración de color dañado.", price: "desde $4,500", duration: "consulta" },
      ],
    },
    {
      title: "Tratamientos capilares",
      icon: "sparkle",
      items: [
        { name: "Keratina", description: "Alisado y reparación profunda. Resultados 3-5 meses.", price: "$2,800", duration: "3 h", tags: ["popular"] },
        { name: "Botox capilar", description: "Hidratación intensiva y sellado de cutícula.", price: "$2,200", duration: "2 h" },
        { name: "Hidratación premium", description: "Ritual con mascarilla Olaplex + vapor.", price: "$1,200", duration: "60 min" },
      ],
    },
    {
      title: "Manicure & Pedicure",
      icon: "hand",
      items: [
        { name: "Manicure clásico", description: "Limado, cutícula y esmalte regular.", price: "$350", duration: "45 min" },
        { name: "Manicure gel", description: "Gel de larga duración. Hasta 3 semanas sin saltarse.", price: "$650", duration: "75 min", tags: ["popular"] },
        { name: "Nail art", description: "Diseños curados. Cada set es único.", price: "desde $850", duration: "90 min", tags: ["signature"] },
        { name: "Spa pedicure", description: "Exfoliación, hidratación y esmalte.", price: "$750", duration: "75 min" },
      ],
    },
    {
      title: "Facial & Skin",
      icon: "leaf",
      items: [
        { name: "Hydrafacial", description: "Limpieza profunda + hidratación con tecnología patentada.", price: "$2,400", duration: "75 min", tags: ["signature"] },
        { name: "Limpieza profunda", description: "Extracción, exfoliación y mascarilla.", price: "$1,800", duration: "75 min" },
        { name: "Anti-edad", description: "Ritual con productos Tata Harper.", price: "$2,800", duration: "90 min" },
      ],
    },
    {
      title: "Make-up",
      icon: "star",
      items: [
        { name: "Maquillaje social", description: "Look natural o glam para evento.", price: "$1,400", duration: "60 min" },
        { name: "Novia (prueba + día)", description: "Sesión de prueba + maquillaje del día de la boda.", price: "$6,500", duration: "2 sesiones", tags: ["bridal", "signature"] },
      ],
    },
  ],
  whyUs: [
    {
      title: "Stylists formadas en el extranjero",
      description: "Nuestro equipo se capacita en Vidal Sassoon London, Redken Academy NYC y Tata Harper.",
      icon: "award",
    },
    {
      title: "Productos premium",
      description: "Trabajamos con Olaplex, Kerastase, Oribe y Tata Harper. Nada de segundas marcas.",
      icon: "leaf",
    },
    {
      title: "Consulta siempre primero",
      description: "Escuchamos tu historia antes de diseñar el servicio. Nunca dos clientas iguales.",
      icon: "heart",
    },
    {
      title: "Reconocimiento editorial",
      description: "Equipo oficial Mercedes-Benz Fashion Week MX y portadas en Vogue Latin America.",
      icon: "star",
    },
  ],
  team: [
    {
      slug: "isabela-montano",
      name: "Isabela Montaño",
      role: "Color Specialist",
      years: 9,
      specialties: ["balayage", "lived-in color", "color correction"],
      instagram: "@isabela.color",
      bio: "Formada en Vidal Sassoon London. Especialista en balayage editorial y transiciones naturales. Ha trabajado con editoriales de Vogue México y Harper's Bazaar.",
      photoUrl: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&q=80",
    },
    {
      slug: "camila-reyes",
      name: "Camila Reyes",
      role: "Master Stylist",
      years: 12,
      specialties: ["cortes editoriales", "texturas rizadas"],
      instagram: "@camila.cuts",
      bio: "Stylist oficial de Mercedes-Benz Fashion Week MX. Cortes que respetan el movimiento natural del cabello.",
      photoUrl: "https://images.unsplash.com/photo-1595944924311-6c6f01a5af9d?w=600&q=80",
    },
    {
      slug: "daniela-chavez",
      name: "Daniela Chávez",
      role: "Nail Artist",
      years: 7,
      specialties: ["nail art", "gel extensions", "minimalist"],
      instagram: "@dani.nailstudio",
      bio: "Diseños curados. Cada set es único. Signature: nail art minimalista inspirado en arte contemporáneo.",
      photoUrl: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&q=80",
    },
    {
      slug: "renata-soto",
      name: "Renata Soto",
      role: "Skin Therapist",
      years: 10,
      specialties: ["hydrafacial", "anti-edad", "dermaplaning"],
      instagram: "@renata.skin",
      bio: "Certificada en Tata Harper. Rituales faciales personalizados por tipo de piel y necesidad específica.",
      photoUrl: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=600&q=80",
    },
    {
      slug: "valeria-aguirre",
      name: "Valeria Aguirre",
      role: "Makeup Artist",
      years: 8,
      specialties: ["novia", "editorial", "glass skin"],
      instagram: "@val.makeup",
      bio: "Maquillaje que dura toda la noche sin retoques. Signature: glass skin y looks editoriales para novias modernas.",
      photoUrl: "https://images.unsplash.com/photo-1588701177108-e1e8b2166b32?w=600&q=80",
    },
    {
      slug: "paola-duran",
      name: "Paola Durán",
      role: "Senior Stylist",
      years: 6,
      specialties: ["blowouts", "updos", "cortes bob"],
      instagram: "@paola.hairstudio",
      bio: "Especialista en bob francés y blowouts de larga duración. Forma cada corte a mano alzada.",
      photoUrl: "https://images.unsplash.com/photo-1611432579402-7037e3e2c1e4?w=600&q=80",
    },
  ],
  gallery: [
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800",
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800",
    "https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=800",
    "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=800",
    "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800",
    "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=800",
  ],
  testimonials: [
    { name: "Mariana T.", text: "Vengo con Camila hace 4 años y es la única que entiende mis ondas. Sales del salón como si caminaras a tu propia alfombra roja.", rating: 5, source: "Google" },
    { name: "Sofía R.", text: "Isabela hizo un color correction de pesadilla y quedé mejor que nunca. El diagnóstico inicial fue tan profesional que sentí que estaba en consulta médica.", rating: 5, source: "Google" },
    { name: "Regina M.", text: "Me hicieron el maquillaje de novia con Valeria y fue la mejor decisión. 14 horas, fotos, lluvia, baile — y aguantó todo.", rating: 5, source: "Google" },
  ],
  stats: [
    { label: "Años creando rituales", value: 8, suffix: "+" },
    { label: "Clientas atendidas", value: 12000, suffix: "+" },
    { label: "Stylists en el equipo", value: 6, suffix: "" },
  ],
  reservations: {
    enabled: true,
    minGuests: 1,
    maxGuests: 3,
    advanceHours: 24,
    policyText:
      "Reserva por WhatsApp o directo en Fresha. Política de cancelación 24 hrs sin costo — menos 50% · no-show 100%. Servicios superiores a $1,500 requieren depósito 30%.",
  },
  faqs: [
    {
      question: "¿Cómo reservo?",
      answer:
        "Por WhatsApp o directo en nuestra cuenta de Fresha. Para servicios de color correction y novia siempre agendamos consulta previa gratuita.",
    },
    {
      question: "¿Cuál es la política de cancelación?",
      answer:
        "24 horas antes sin costo. Menos de 24 horas: 50% del servicio. No-show: 100%. En servicios superiores a $1,500 pedimos depósito del 30% al reservar.",
    },
    {
      question: "¿Hacen color correction sin consulta?",
      answer:
        "No. Color correction requiere consulta previa gratuita de 20 minutos para evaluar el cabello y diseñar el plan. La consulta se agenda por WhatsApp.",
    },
    {
      question: "¿Qué productos usan?",
      answer:
        "Trabajamos exclusivamente con marcas premium: Olaplex, Kerastase, Oribe para cabello, y Tata Harper para skin. Sin segundas marcas.",
    },
    {
      question: "¿Hay parking?",
      answer:
        "Valet parking $80. También hay estacionamiento público en la zona de Masaryk.",
    },
    {
      question: "¿Atienden novias?",
      answer:
        "Sí — ofrecemos paquete de novia con prueba + día con Valeria Aguirre (makeup) e Isabela Montaño (hair). Contáctanos para agendar la prueba.",
    },
  ],
  integrations: {
    booking: {
      provider: "fresha",
      freshaUrl: "https://www.fresha.com/a/noir-et-or-atelier-mexico-city",
      // PROD: reemplazar con la URL real de la cuenta Fresha del negocio
    },
    payments: {
      stripePublishableKey: "", // PROD: Stripe para gift cards y membresías
      shopifyStoreUrl: "",       // PROD: tienda Shopify si se vende producto
    },
    analytics: {
      googleAnalyticsId: "",
      metaPixelId: "",
    },
    social: {
      instagram: "@noiretor.atelier",
      instagramEmbedId: "",      // PROD: ID para SnapWidget/Elfsight
      facebook: "noiretoratelier",
    },
  },
  social: {
    facebook: "https://facebook.com/noiretoratelier",
    instagram: "https://instagram.com/noiretor.atelier",
  },
};
