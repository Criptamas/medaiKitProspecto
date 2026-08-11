/**
 * ────────────────────────────────────────────────────────────────────────
 *  CONFIGURACIÓN ÚNICA — edita todo aquí, no en los componentes.
 * ────────────────────────────────────────────────────────────────────────
 *  Los placeholders {{...}} son lo único que debes completar tú.
 */

export const site = {
  /** {{NUMERO_WHATSAPP}} — formato internacional, solo dígitos (ej. 584121234567) */
  whatsapp: '584123290941',

  /** {{DOMINIO}} — dominio final con https, sin barra al final (para meta tags y OG) */
  domain: 'https://propuesta.elprospectove.com',

  /** {{AVATAR}} — foto o logo de la marca. Reemplaza /public/avatar.svg (o sube un .png y cambia esta ruta). */
  avatar: '/avatar.svg',

  /** {{ANIO}} — año del footer */
  year: 2026,

  handle: '@elprospectove',
  brand: 'El Prospecto',
  title: 'El Prospecto — Media kit para agencias de loterías',
  description:
    'Pauta tu marca ante una audiencia de jugadores activos de animalitos y loterías en Venezuela. 41.800 seguidores en 5 canales, producción incluida y resultados medibles.',
  /** imagen OG generada por el proyecto (scripts/generate-og.mjs) */
  ogImage: '/og.png',
} as const;

/** Construye un enlace de WhatsApp con el mensaje precargado. */
export function waLink(plan?: string): string {
  const base = 'Hola, vengo de la propuesta y me interesa';
  const text = plan ? `${base} el plan ${plan}.` : `${base} una colaboración.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/* ── HERO ──────────────────────────────────────────────────────────────── */

export const hero = {
  eyebrow: 'Media kit · Propuesta de colaboración',
  title: 'Pon tu agencia frente a jugadores reales, no frente a un público general.',
  lead: 'Una audiencia de jugadores activos de animalitos y loterías en Venezuela, distribuida en cinco canales y producida aquí, pieza por pieza.',
} as const;

/* ── LA RED (métricas) ─────────────────────────────────────────────────── */

export interface Channel {
  name: string;
  handle?: string;
  followers: string;
  unit: string;
  note?: string;
}

export const channels: Channel[] = [
  { name: 'TikTok', handle: '@elprospectove', followers: '21.000', unit: 'seguidores', note: '~10.000 vistas promedio por pieza' },
  { name: 'Instagram', followers: '10.800', unit: 'seguidores', note: '~3.000 vistas promedio por pieza' },
  { name: 'Facebook', followers: '7.000', unit: 'seguidores' },
  { name: 'Threads', followers: '2.000', unit: 'seguidores' },
  { name: 'Telegram', followers: '1.000', unit: 'miembros', note: 'canal directo, apertura ~85%' },
];

export const networkTotals = {
  followers: '41.800',
  channels: '5',
  reachPerPiece: '~15.000',
} as const;

/* ── CAPTURAS DE MÉTRICAS  ({{CAPTURAS_METRICAS}}) ──────────────────────────
 *
 *  Cómo añadir tus capturas (paso a paso):
 *   1. Guarda las imágenes en la carpeta:  public/metricas/
 *   2. Añade una línea por captura en la lista de abajo, quitando el //
 *   3. Guarda el archivo. (En desarrollo se recarga solo; para producir: npm run build)
 *
 *  Si la lista queda vacía, se muestra el recuadro de marcador de posición.
 */
export interface Capture {
  /** Ruta dentro de /public. Ej: '/metricas/tiktok.png' */
  src: string;
  /** Texto alternativo (accesibilidad). Describe qué se ve. */
  alt: string;
  /** Pie de foto opcional que aparece bajo la imagen. */
  caption?: string;
  /** Ancho y alto reales en píxeles (opcional, evita saltos de carga). */
  width?: number;
  height?: number;
}

export const captures: Capture[] = [
   { src: '/metricas/TikTok.png',    alt: 'Panel de estadísticas de TikTok',    caption: 'TikTok · últimos 28 días' },
   { src: '/metricas/Instagram.png', alt: 'Panel de estadísticas de Instagram', caption: 'Instagram · alcance mensual' },
   { src: '/metricas/Telegram.png',  alt: 'Panel del canal de Telegram',        caption: 'Telegram · apertura ~85%' },
];

/* ── POR QUÉ ESTA AUDIENCIA ────────────────────────────────────────────── */

export const reasons = [
  {
    title: 'Audiencia sin desperdicio',
    body: 'No es una cuenta general con jugadores dentro: es una cuenta de jugadores. Cada seguidor es el perfil exacto de cliente de tu agencia.',
  },
  {
    title: 'Producción incluida',
    body: 'Las piezas se producen aquí, con personajes y mascotas de marca consistentes entre videos. No entregas material: llega listo.',
  },
  {
    title: 'Resultado medible',
    body: 'Cada campaña sale con palabra clave o número dedicado. Sabes cuántas personas llegaron desde la red y no hay nada que discutir.',
  },
] as const;

/* ── PLANES (talones de ticket) ────────────────────────────────────────── */

export interface Plan {
  id: string;
  serial: string;
  name: string;
  price: string;
  period: string;
  tagline: string;
  features: string[];
  reach: string;
  recommended: boolean;
}

export const plans: Plan[] = [
  {
    id: 'ticket',
    serial: 'SERIE TK · N.º 0200',
    name: 'Ticket',
    price: '$200',
    period: '/ mes',
    tagline: 'Para probar la red sin comprometer presupuesto.',
    features: [
      '4 piezas de video al mes (TikTok + Instagram)',
      '8 historias de Instagram',
      'Mención de marca en la descripción de cada pieza',
      'Palabra clave de rastreo para medir personas referidas',
    ],
    reach: '~55.000 impresiones al mes',
    recommended: false,
  },
  {
    id: 'tripleta',
    serial: 'SERIE TR · N.º 0420',
    name: 'Tripleta',
    price: '$420',
    period: '/ mes',
    tagline: 'El plan que hace que tu marca se vuelva familiar en el feed.',
    features: [
      '8 piezas de video al mes en la red completa (TikTok, Instagram, Facebook, Threads)',
      '20 historias de Instagram',
      '2 menciones dedicadas en el canal de Telegram',
      'Enlace fijo en la biografía de Instagram y TikTok',
      '1 pieza con personaje o mascota propia de tu marca, producción incluida',
      'Reporte mensual de métricas',
    ],
    reach: '~130.000 impresiones al mes',
    recommended: true,
  },
  {
    id: 'pozo',
    serial: 'SERIE PZ · N.º 0800',
    name: 'Pozo',
    price: '$800',
    period: '/ mes',
    tagline: 'Presencia dominante y la categoría cerrada a la competencia.',
    features: [
      '16 piezas de video al mes en la red completa',
      'Historias sin límite',
      '4 menciones dedicadas en Telegram',
      'Exclusividad de categoría: ninguna otra agencia aparece en la red durante el mes contratado',
      'Derechos de uso: puedes pautar las piezas en Meta Ads y TikTok Ads',
      '4 piezas con personaje o mascota propia de tu marca',
      'Número dedicado de rastreo + reporte quincenal',
    ],
    reach: '~260.000 impresiones al mes',
    recommended: false,
  },
];

export const affiliate = {
  title: 'Plan Afiliado',
  eligibility: 'Solo para plataformas con panel de seguimiento propio.',
  lines: [
    'Mínimo garantizado de $250 al mes más 25–30 % de revenue share sobre el ingreso neto de los usuarios referidos.',
    'Alternativa híbrida: $6–12 por usuario verificado con primer depósito, más 15–20 % de revenue share.',
    'Liquidación mensual con período de retención estándar de 60 a 90 días. Condiciones a convenir.',
  ],
} as const;

/* ── SERVICIOS SUELTOS ─────────────────────────────────────────────────── */

export const services = [
  { label: 'Pieza suelta solo TikTok', price: '$40' },
  { label: 'Pieza suelta en la red completa', price: '$65' },
  { label: 'Ráfaga de 3 historias en Instagram', price: '$12' },
  { label: 'Mención dedicada en el canal de Telegram', price: '$35' },
  { label: 'Producción de video con IA sin distribución', price: 'desde $25' },
  { label: 'Exclusividad de categoría (añadido a Ticket o Tripleta)', price: '+$300 / mes' },
  { label: 'Derechos de uso para pautar las piezas', price: '+30 % sobre el plan' },
] as const;

/* ── CÓMO SE MIDE (secuencia real) ─────────────────────────────────────── */

export const measureSteps = [
  'Antes de publicar acordamos una palabra clave o un número de WhatsApp dedicado para la campaña.',
  'Las piezas salen con esa instrucción incluida en el guion y en la descripción.',
  'Al cierre del mes recibes el reporte con alcance, interacciones y personas que llegaron con la palabra clave.',
] as const;

/* ── CONDICIONES ───────────────────────────────────────────────────────── */

export const conditions = [
  '50 % al confirmar, 50 % al cierre del mes.',
  'Pago móvil, USDT o Zelle. No se acepta canje, saldo ni bonos en aplicación.',
  'El calendario de publicación se entrega a los 7 días de confirmado el plan.',
  'Contratación mínima de un mes. Trimestre pagado por adelantado: 10 % de descuento.',
  'Dos rondas de ajustes por pieza incluidas.',
] as const;

/* ── PREGUNTAS FRECUENTES ──────────────────────────────────────────────── */

export const faqs = [
  {
    q: '¿Producen el contenido o lo entrego yo?',
    a: 'Se produce aquí. También podemos distribuir material propio de tu agencia si lo prefieres.',
  },
  {
    q: '¿Trabajan con otras agencias?',
    a: 'Sí, salvo que contrates exclusividad de categoría.',
  },
  {
    q: '¿Puedo pagar con saldo en la aplicación?',
    a: 'No. Solo pago móvil, USDT o Zelle.',
  },
  {
    q: '¿Cuándo empiezan a salir las piezas?',
    a: 'Siete días después de confirmar el plan.',
  },
  {
    q: '¿Qué pasa si una pieza rinde muy por encima del promedio?',
    a: 'Replicamos el formato en el siguiente ciclo sin costo adicional.',
  },
  {
    q: '¿Puedo pautar las piezas como anuncio?',
    a: 'Sí, contratando derechos de uso.',
  },
] as const;

/* ── CIERRE ────────────────────────────────────────────────────────────── */

export const closing = {
  title: 'Tu categoría se decide en el feed de esta gente.',
  body: 'Escríbeme con el plan que te encaje y armamos el calendario del primer mes.',
} as const;
