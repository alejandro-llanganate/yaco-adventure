import { publicUrl } from '../utils/paths';

const img = (file) => publicUrl(`/assets/services/${file}`);

/** Experiencias de Yaco — imágenes en public/assets/services */
export const HERO_MOSAIC = [
  { src: img('puyo_tour.jpeg'), span: 'hero-cell--featured' },
  { src: img('puyo.jpeg'), span: 'hero-cell--tall' },
  { src: img('canyoning2.jpeg'), span: '' },
  { src: img('puyo_community.jpeg'), span: '' },
  { src: img('capibara_tour.jpeg'), span: '' },
  { src: img('waoranis.jpeg'), span: 'hero-cell--wide' },
  { src: img('tayos1.jpeg'), span: '' },
];

export const YACO_SERVICES = [
  {
    id: 'canyoning',
    slug: 'canyoning',
    icon: 'fa-water',
    accent: '#34A8E0',
    featured: img('canyoning2.jpeg'),
    gallery: [img('canoying.jpeg'), img('canoying3.jpeg')],
  },
  {
    id: 'amazonIndigenous',
    slug: 'selva-indigena',
    icon: 'fa-leaf',
    accent: '#9ACD32',
    featured: img('waoranis.jpeg'),
    gallery: [img('kichwa.jpeg'), img('shuar.jpeg'), img('puyo_community.jpeg')],
  },
  {
    id: 'caveExpeditions',
    slug: 'cuevas-amazonia',
    icon: 'fa-mountain',
    accent: '#F39200',
    featured: img('tayos.jpeg'),
    gallery: [img('tayos1.jpeg'), img('tayos2.jpeg')],
  },
  {
    id: 'tayosExpedition',
    slug: 'cueva-de-los-tayos',
    icon: 'fa-hiking',
    accent: '#FDE01A',
    featured: img('tayos1.jpeg'),
    gallery: [img('tayos2.jpeg'), img('tayos.jpeg')],
  },
  {
    id: 'pastazaTayosDay',
    slug: 'tayos-un-dia',
    icon: 'fa-route',
    accent: '#34A8E0',
    featured: img('tayos2.jpeg'),
    gallery: [img('puyo.jpeg'), img('puyo_tour.jpeg')],
  },
  {
    id: 'communityTourism',
    slug: 'turismo-comunitario',
    icon: 'fa-hands-helping',
    accent: '#9ACD32',
    featured: img('turismo_comunitario.jpeg'),
    gallery: [img('puyo_community.jpeg'), img('capibara_tour.jpeg'), img('puyo_tour.jpeg')],
  },
  {
    id: 'ancestralHealing',
    slug: 'sanacion-ancestral',
    icon: 'fa-spa',
    accent: '#86B817',
    featured: img('puyo_community.jpeg'),
    gallery: [img('puyo.jpeg'), img('kichwa.jpeg')],
  },
];

export function getServiceBySlug(slug) {
  return YACO_SERVICES.find((s) => s.slug === slug);
}

export function getServiceById(id) {
  return YACO_SERVICES.find((s) => s.id === id);
}
