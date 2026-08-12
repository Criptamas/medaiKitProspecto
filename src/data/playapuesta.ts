/**
 * ────────────────────────────────────────────────────────────────────────
 *  PLAYAPUESTA.COM — Propuesta de colaboración (página /playapuesta)
 * ────────────────────────────────────────────────────────────────────────
 *  Todo el contenido de esta landing vive aquí. Los componentes solo pintan.
 *  Reutiliza el mismo sistema de diseño del proyecto (talón de ticket).
 *
 *  NOTA SOBRE PRECIOS:
 *   · El plan «Triple» ($250) es el confirmado por ti.
 *   · «Terminal» ($150) y «Banca» ($450) son sugerencias editables: ajusta el
 *     precio y las características a tu gusto en la lista `plans` de abajo.
 */

/* ── META de la página ─────────────────────────────────────────────────── */

export const meta = {
  title: 'Playapuesta × El Prospecto — Propuesta de gestión de Instagram',
  description:
    'Deja de alquilar audiencias ajenas. Convierte tu Instagram en el canal que genera alcance, leads y ventas reales — $250 al mes, todo incluido.',
  path: '/playapuesta',
  ogImage: '/og-playapuesta.png',
  ogAlt: 'Propuesta: gestión de Instagram para Playapuesta por $250 al mes, todo incluido.',
} as const;

/* ── AVISO (mini-banner superior) ──────────────────────────────────────── */

export const notice =
  'Esto es solo una propuesta y no es vinculante: no afecta en nada el acuerdo que ya tenemos. Léela con calma y, si no te encaja, seguimos igual — sin problema.';

/* ── HERO ──────────────────────────────────────────────────────────────── */

export const hero = {
  eyebrow: 'Propuesta de colaboración · Playapuesta.com',
  title: 'Deja de alquilar la audiencia de otros. Construye la tuya.',
  lead: 'Hoy tu presupuesto se reparte entre dateros y cuentas ajenas que prestan su público un rato y se lo quedan al final. Concentrémoslo en tu propio Instagram: contenido diario, alcance real y ventas que se miden.',
  ctaPrimary: { label: 'Ver la propuesta', href: '#propuesta' },
} as const;

/* ── EL DIAGNÓSTICO — dónde se va hoy el presupuesto ────────────────────── */

export const diagnosis = {
  eyebrow: 'El diagnóstico',
  title: 'Dónde se va hoy tu presupuesto',
  lead: 'Agencias como Roscadiz pagan Meta Ads para alcanzar público frío. Playapuesta paga por aparecer en dateros, guachero activo, lotería de Oriente y otras cuentas. Es el mismo problema de fondo: alquilas la audiencia de otro.',
  points: [
    {
      title: 'Pagas por aparecer, no por pertenecer',
      body: 'La campaña termina y el seguidor sigue siendo del datero, no tuyo. No queda nada construido.',
    },
    {
      title: 'Presupuesto disperso',
      body: 'Muchas cuentas, muchos pagos, ninguna medición unificada. No sabes qué peso real trae cada bolívar invertido.',
    },
    {
      title: 'Público prestado',
      body: 'La gente está ahí por el contenido de esa cuenta, no por Playapuesta. Ese interés no se transfiere a tu marca.',
    },
  ],
} as const;

/* ── CAPTURA DE ROSCADIZ (evidencia del diagnóstico) ─────────────────────────
 *
 *  Cómo añadir la captura:
 *   1. Guarda la imagen en:  public/  (ej. public/roscadiz-meta-ads.png)
 *   2. Descomenta la línea de abajo y pon el nombre exacto del archivo.
 *   3. Guarda. (En desarrollo se recarga solo.)
 *
 *  Si la lista queda vacía, se muestra el recuadro marcador de posición.
 */
export interface Capture {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export const diagnosisCaptures: Capture[] = [
  { src: '/roscadiz-meta-ads.png', alt: 'Estas son mis estadisticas en los ultimos dias, mes y semana en donde se refleja mi flujo.', caption: 'Estas son mis estadisticas en los ultimos dias, mes y semana en donde se refleja mi flujo.' },
];

/* ── LA PROPUESTA ──────────────────────────────────────────────────────── */

export const proposal = {
  eyebrow: 'La propuesta',
  title: 'Tu Instagram como canal, no como aviso',
  lead: 'Yo manejo y distribuyo tu cuenta de Instagram. Todo el esfuerzo construye un activo que es tuyo y que queda.',
  pillars: [
    {
      title: 'Contenido diario y constante',
      body: 'Publicaciones e historias todos los días, con línea gráfica propia. La cuenta deja de estar apagada y el algoritmo lo nota.',
    },
    {
      title: 'Interacción real, no comprada',
      body: 'Trivias, preguntas y dinámicas que generan comentarios, reacciones y compartidos reales. Son las señales que empujan tu alcance orgánico.',
    },
    {
      title: 'Pauta desde tu propia cuenta',
      body: 'Los anuncios salen de Playapuesta, no de un tercero. Cada dólar de pauta además te deja seguidores, píxel y retargeting propios.',
    },
  ],
} as const;

/* ── PRESUPUESTO — alquilar vs. construir ───────────────────────────────── */

export const budget = {
  eyebrow: 'Optimización del presupuesto',
  title: 'El mismo dinero, pero construyendo lo tuyo',
  lead: 'No te pido más presupuesto. Te propongo redirigir una parte del que ya gastas en cuentas ajenas hacia tu propio canal.',
  today: {
    label: 'Como se gasta hoy',
    tag: 'Alquilar',
    items: [
      'Pagos sueltos a varios dateros y cuentas de terceros',
      'El alcance desaparece cuando termina la campaña',
      'Sin píxel, sin seguidores ni retargeting propios',
      'Medición fragmentada, imposible de comparar',
      'El activo (la audiencia) queda en manos ajenas',
    ],
    total: 'Presupuesto disperso',
    totalNote: 'sin un activo que quede a tu nombre',
  },
  proposed: {
    label: 'Con esta propuesta',
    tag: 'Construir',
    items: [
      'Un solo canal que crece cada día: tu Instagram',
      '~150 publicaciones al mes + historias diarias',
      '1 anuncio corrido desde tu cuenta (píxel y datos propios)',
      'Acceso a la audiencia de @elprospectove',
      'Todo medido con palabra clave o número dedicado',
    ],
    total: '$250 / mes',
    totalNote: 'gestión completa + pauta incluida',
  },
} as const;

/* ── LA OFERTA (una sola, con todo el detalle) ─────────────────────────── */

export interface OfferItem {
  label: string;
  detail: string;
}

export const offer = {
  eyebrow: 'La oferta',
  title: 'Una sola propuesta, sin letra pequeña',
  serial: 'SERIE TR · N.º 0250',
  name: 'Gestión mensual de tu Instagram',
  price: '$250',
  period: '/ mes',
  tagline: 'Una sola tarifa, todo incluido. Tu Instagram trabajando todos los días.',
  includes: [
    {
      label: '5 publicaciones diarias',
      detail:
        'Feed cuidado todos los días —cerca de 150 piezas al mes— con línea gráfica propia y constante.',
    },
    {
      label: 'Historias a diario',
      detail: 'Varias historias cada día para mantener la cuenta viva, presente y arriba en el feed.',
    },
    {
      label: '1 anuncio desde tu propia cuenta',
      detail:
        'Creamos y gestionamos una campaña en Meta corrida desde Playapuesta. La pauta va incluida en el plan y el píxel, los seguidores y los datos quedan tuyos.',
    },
    {
      label: 'Colaboración con @elprospectove',
      detail:
        'Exposición ante 41.800 jugadores activos de loterías y animalitos en Venezuela: tu público exacto, no uno general.',
    },
    {
      label: 'Trivias y dinámicas',
      detail:
        'Contenido que genera comentarios, reacciones y compartidos reales —las señales que empujan tu alcance orgánico.',
    },
    {
      label: 'Community management diario',
      detail: 'Respondemos comentarios y mensajes directos para que ningún interesado se enfríe.',
    },
    {
      label: 'Medición y reporte mensual',
      detail:
        'Palabra clave o número dedicado para atribuir las ventas, con reporte de alcance e interacción al cierre del mes.',
    },
  ] as OfferItem[],
  seal: 'Todo incluido',
  footnote:
    'Los detalles finos —arranque, forma de pago, ajustes de contenido— los acordamos juntos. Esto es un punto de partida, no un paquete cerrado.',
} as const;

/* ── CIERRE (para negociar) ────────────────────────────────────────────── */

export const closing = {
  title: 'Es una propuesta para conversar, no un trato cerrado.',
  body: 'Si te hace sentido, escríbeme y lo ajustamos a lo que necesites: contenido, enfoque, presupuesto. Y si no, todo sigue igual como hasta ahora — sin ningún problema.',
} as const;
