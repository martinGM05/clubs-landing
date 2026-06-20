// Archivo central de configuración del club.
// Todos los textos e imágenes se gestionan desde aquí.

export interface Facility {
  id: string
  name: string
  description: string
  icon: string
  image: string
  features: string[]
}

export interface Sport {
  id: string
  name: string
  description: string
  image: string
  href: string
}

export interface ClubEvent {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  category: 'deportivo' | 'social' | 'familiar' | 'cultural'
  image: string
}

export interface GalleryImage {
  id: string
  src: string
  alt: string
  span?: 'wide' | 'tall' | 'normal'
}

export interface Testimonial {
  id: string
  name: string
  role: string
  content: string
  rating: number
  initials: string
}

export interface MembershipPlan {
  id: string
  name: string
  price: number
  period: string
  description: string
  features: string[]
  notIncluded?: string[]
  featured: boolean
  cta: string
}

export interface ClubData {
  name: string
  shortName: string
  tagline: string
  description: string
  founding: number
  hero: {
    image: string
    headline: string
    subheadline: string
    cta: {
      primary: string
      primaryHref: string
      secondary: string
      secondaryHref: string
    }
  }
  stats: Array<{ value: string; label: string }>
  facilities: Facility[]
  sports: Sport[]
  events: ClubEvent[]
  gallery: GalleryImage[]
  testimonials: Testimonial[]
  membership: {
    tagline: string
    description: string
    plans: MembershipPlan[]
  }
  contact: {
    email: string
    phone: string
    address: string
    city: string
    hours: string
  }
  social: Array<{
    platform: string
    url: string
    icon: string
  }>
  nav: Array<{ label: string; href: string }>
}

export const club: ClubData = {
  name: 'Club Campestre Teziutlán',
  shortName: 'CCT',
  tagline: 'Donde el deporte y la comunidad se encuentran',
  description:
    'Desde 1985, el Club Campestre Teziutlán es el destino de referencia para familias y deportistas que buscan lo mejor en instalaciones, comunidad y experiencias de alto nivel en el corazón de la Sierra Norte de Puebla.',
  founding: 1985,

  hero: {
    image: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1920&q=85',
    headline: 'Club Campestre\nTeziutlán',
    subheadline: 'Donde el deporte, la familia y la naturaleza se unen.',
    cta: {
      primary: 'Conoce las membresías',
      primaryHref: '#memberships',
      secondary: 'Agenda una visita',
      secondaryHref: '#contact',
    },
  },

  stats: [
    { value: '38+', label: 'Años de historia' },
    { value: '2,500+', label: 'Familias socias' },
    { value: '12', label: 'Disciplinas deportivas' },
    { value: '45 ha', label: 'De naturaleza' },
  ],

  facilities: [
    {
      id: 'golf',
      name: 'Golf',
      description:
        'Campo de 18 hoyos diseñado por expertos con vistas panorámicas a las montañas de la Sierra Norte.',
      icon: 'lucide:flag',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      features: ['18 hoyos par 72', 'Pro shop & rentals', 'Driving range', 'Lecciones privadas'],
    },
    {
      id: 'tennis',
      name: 'Tenis',
      description:
        '8 canchas con superficie de polvo de ladrillo y cancha rápida, iluminadas para juego nocturno.',
      icon: 'lucide:circle-dot',
      image: 'https://images.unsplash.com/photo-1551773188-0801da12ddae?w=800&q=80',
      features: ['8 canchas', 'Torneos mensuales', 'Academia juvenil', 'Coach certificado'],
    },
    {
      id: 'padel',
      name: 'Pádel',
      description:
        '6 canchas panorámicas con la última tecnología en superficie y sistema de iluminación LED.',
      icon: 'lucide:grip',
      image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80',
      features: ['6 canchas panorámicas', 'Ligas activas', 'Clases grupales', 'Torneos regionales'],
    },
    {
      id: 'pool',
      name: 'Alberca',
      description:
        'Complejo acuático con alberca olímpica, chapoteadero y área de hidroterapia en jardines.',
      icon: 'lucide:waves',
      image: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=800&q=80',
      features: ['Alberca olímpica', 'Chapoteadero infantil', 'Área de hidroterapia', 'Clases de natación'],
    },
    {
      id: 'gym',
      name: 'Gimnasio',
      description:
        'Centro de fitness de 1,200 m² con equipamiento de última generación y clases grupales.',
      icon: 'lucide:dumbbell',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
      features: ['1,200 m²', 'Equipamiento premium', 'Entrenadores certificados', 'Yoga & Pilates'],
    },
    {
      id: 'restaurant',
      name: 'Restaurante',
      description:
        'Gastronomía de autor con vistas al campo de golf. Experiencias culinarias únicas.',
      icon: 'lucide:utensils',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
      features: ['Cocina de autor', 'Bar premium', 'Eventos privados', 'Terraza panorámica'],
    },
  ],

  sports: [
    {
      id: 'golf',
      name: 'Golf',
      description:
        'Nuestro campo de 18 hoyos ofrece una experiencia de juego incomparable, rodeado de la naturaleza exuberante de Teziutlán. Par 72, diseñado para desafiar tanto al jugador casual como al competidor regional.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
      href: '#golf',
    },
    {
      id: 'tennis',
      name: 'Tenis & Pádel',
      description:
        'Instalaciones de clase mundial con canchas de tenis y pádel. Programas para todas las edades, desde academia infantil hasta ligas de adultos y torneos regionales que atraen a los mejores jugadores.',
      image: 'https://images.unsplash.com/photo-1551773188-0801da12ddae?w=1200&q=80',
      href: '#tennis',
    },
    {
      id: 'wellness',
      name: 'Fitness & Wellness',
      description:
        'Centro de bienestar integral con gimnasio de alta gama, yoga, pilates, spinning y alberca. Un espacio diseñado holísticamente para tu salud física y mental, con expertos a tu disposición.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
      href: '#wellness',
    },
  ],

  events: [
    {
      id: '1',
      title: 'Torneo Abierto de Golf',
      description:
        'Competencia anual abierta a todos los socios. Tres categorías: amateur, semi-pro y senior. Premios y reconocimientos para los ganadores de cada división.',
      date: '2026-07-15',
      time: '07:00',
      location: 'Campo de Golf Principal',
      category: 'deportivo',
      image: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600&q=80',
    },
    {
      id: '2',
      title: 'Noche de Gala Anual',
      description:
        'La gran celebración del año. Cena de gala, música en vivo, reconocimientos a socios destacados y la mejor compañía en un ambiente de lujo y elegancia incomparables.',
      date: '2026-07-25',
      time: '20:00',
      location: 'Salón Principal',
      category: 'social',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80',
    },
    {
      id: '3',
      title: 'Campeonato de Pádel',
      description:
        'Torneo mixto con formato round-robin. Inscripciones abiertas para parejas de socios. Incluye cena de premiación y premios para los tres primeros lugares.',
      date: '2026-08-05',
      time: '09:00',
      location: 'Canchas de Pádel',
      category: 'deportivo',
      image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&q=80',
    },
    {
      id: '4',
      title: 'Festival Familiar de Verano',
      description:
        'Un día lleno de actividades para toda la familia. Juegos acuáticos, torneos infantiles, música en vivo y gastronomía en un ambiente festivo y seguro para todos.',
      date: '2026-08-17',
      time: '10:00',
      location: 'Área de Albercas',
      category: 'familiar',
      image: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600&q=80',
    },
  ],

  gallery: [
    { id: '1',  src: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&q=80',  alt: 'Vista aérea del campo de golf',   span: 'wide' },
    { id: '2',  src: 'https://images.unsplash.com/photo-1551773188-0801da12ddae?w=600&q=80',  alt: 'Canchas de tenis',                 span: 'normal' },
    { id: '3',  src: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600&q=80',  alt: 'Alberca olímpica',               span: 'tall' },
    { id: '4',  src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',  alt: 'Restaurante del club',           span: 'normal' },
    { id: '5',  src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',  alt: 'Campo de golf al atardecer',        span: 'normal' },
    { id: '6',  src: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&q=80',  alt: 'Canchas de pádel',                  span: 'normal' },
    { id: '7',  src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80',  alt: 'Área de gimnasio',               span: 'normal' },
    { id: '8',  src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',  alt: 'Noche de gala en el salón',       span: 'wide' },
    { id: '9',  src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80',  alt: 'Familias en el club',             span: 'normal' },
    { id: '10', src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80',  alt: 'Área de descanso junto a la alberca', span: 'normal' },
    { id: '11', src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80',  alt: 'Sesión de entrenamiento',         span: 'normal' },
    { id: '12', src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80',  alt: 'Paisaje natural del club',        span: 'wide' },
  ],

  testimonials: [
    {
      id: '1',
      name: 'Roberto Martínez',
      role: 'Socio desde 2008',
      content:
        'El Club Campestre Teziutlán se ha convertido en el segundo hogar de mi familia. Las instalaciones son impecables y la comunidad de socios es extraordinaria. No podríamos imaginar nuestra vida sin este lugar.',
      rating: 5,
      initials: 'RM',
    },
    {
      id: '2',
      name: 'Ana Sofía Herrera',
      role: 'Socia desde 2015',
      content:
        'Como practicante de golf desde hace 10 años, puedo decir que el campo del club es de los mejores en la región. El servicio es siempre de primera clase y el ambiente es absolutamente inigualable.',
      rating: 5,
      initials: 'AH',
    },
    {
      id: '3',
      name: 'Carlos Mendoza',
      role: 'Socio desde 2012',
      content:
        'Traer a mis hijos a las clases de tenis y pádel ha sido una de las mejores decisiones. El equipo de entrenadores es profesional y los niños han progresado de manera increíble en los últimos meses.',
      rating: 5,
      initials: 'CM',
    },
  ],

  membership: {
    tagline: 'Elige tu membresía',
    description:
      'Planes diseñados para adaptarse a tu estilo de vida y el de tu familia, con acceso a instalaciones de clase mundial.',
    plans: [
      {
        id: 'social',
        name: 'Social',
        price: 2500,
        period: 'mes',
        description: 'Acceso a instalaciones sociales y la vida cultural del club.',
        features: [
          'Restaurante y bar',
          'Instalaciones sociales',
          'Eventos y actividades',
          'Área de jardines',
          '2 invitados mensuales',
        ],
        notIncluded: ['Campo de golf', 'Alberca', 'Gimnasio'],
        featured: false,
        cta: 'Solicitar información',
      },
      {
        id: 'familiar',
        name: 'Familiar',
        price: 4500,
        period: 'mes',
        description: 'La experiencia completa para toda tu familia con acceso a todos los deportes.',
        features: [
          'Todo lo del plan Social',
          'Acceso a todos los deportes',
          'Alberca y gimnasio',
          'Academia deportiva infantil',
          '5 invitados mensuales',
          'Estacionamiento preferente',
        ],
        featured: true,
        cta: 'Comenzar ahora',
      },
      {
        id: 'premium',
        name: 'Premium',
        price: 8000,
        period: 'mes',
        description: 'La experiencia definitiva con beneficios exclusivos y acceso prioritario.',
        features: [
          'Todo lo del plan Familiar',
          'Campo de golf ilimitado',
          'Carrito de golf incluido',
          'Locker privado',
          'Invitados ilimitados',
          'Reservaciones prioritarias',
          'Eventos VIP exclusivos',
        ],
        featured: false,
        cta: 'Solicitar información',
      },
    ],
  },

  contact: {
    email: 'info@clubcampestre.mx',
    phone: '+52 231 312 0000',
    address: 'Carretera Teziutlán-Tlatlauqui Km 3.5',
    city: 'Teziutlán, Puebla, México',
    hours: 'Lun–Dom: 06:00 – 22:00 hrs',
  },

  social: [
    { platform: 'Facebook', url: '#', icon: 'lucide:facebook' },
    { platform: 'Instagram', url: '#', icon: 'lucide:instagram' },
    { platform: 'Twitter', url: '#', icon: 'lucide:twitter' },
    { platform: 'YouTube', url: '#', icon: 'lucide:youtube' },
  ],

  nav: [
    { label: 'Instalaciones', href: '#facilities' },
    { label: 'Deportes', href: '#sports' },
    { label: 'Eventos', href: '#events' },
    { label: 'Galería', href: '#gallery' },
    { label: 'Membresías', href: '#memberships' },
    { label: 'Contacto', href: '#contact' },
  ],
}
