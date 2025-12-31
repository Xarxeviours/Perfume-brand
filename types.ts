
export interface Perfume {
  id: string;
  name: string;
  collection: string;
  description: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  price: number;
  image: string;
  intensity: 'Light' | 'Medium' | 'Rich' | 'Extrait';
}

export interface ScentRecommendation {
  profileName: string;
  reasoning: string;
  suggestedNotes: string[];
  vibe: string;
}

export type ViewState = 'home' | 'collection' | 'finder' | 'details' | 'animator';
