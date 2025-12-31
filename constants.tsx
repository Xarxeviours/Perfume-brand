
import { Perfume } from './types';

export const PERFUMES: Perfume[] = [
  {
    id: '1',
    name: 'Soleil Doré',
    collection: 'Les Lumières',
    description: 'A radiant burst of Mediterranean sun captured in a bottle. Shimmering citrus meets warm amber.',
    notes: {
      top: ['Bergamot', 'Mandarin'],
      heart: ['Neroli', 'Jasmine'],
      base: ['White Musk', 'Amber']
    },
    price: 185,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800',
    intensity: 'Medium'
  },
  {
    id: '2',
    name: 'Nuit Velours',
    collection: 'Les Ombres',
    description: 'An intoxicating, mysterious journey through a midnight garden. Deep, dark, and utterly seductive.',
    notes: {
      top: ['Black Pepper', 'Plum'],
      heart: ['Damask Rose', 'Patchouli'],
      base: ['Oud', 'Vanilla Bean']
    },
    price: 240,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800',
    intensity: 'Rich'
  },
  {
    id: '3',
    name: 'Brume de Rose',
    collection: 'Les Jardins',
    description: 'The delicate freshness of dew-covered petals at dawn. Airy, floral, and timelessly elegant.',
    notes: {
      top: ['Lychee', 'Pink Peony'],
      heart: ['Turkish Rose', 'Lily of the Valley'],
      base: ['Cedarwood', 'Soft Musk']
    },
    price: 165,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800',
    intensity: 'Light'
  },
  {
    id: '4',
    name: 'Ambre Mystique',
    collection: 'Les Ombres',
    description: 'A golden resinous warmth that lingers on the skin like a precious silk scarf.',
    notes: {
      top: ['Cardamom', 'Cinnamon'],
      heart: ['Labdanum', 'Incense'],
      base: ['Sandalwood', 'Benzoin']
    },
    price: 210,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=801',
    intensity: 'Extrait'
  }
];
