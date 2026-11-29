export type Category = 'Adventure' | 'Culture' | 'Beaches' | 'Nature' | 'City breaks' | 'Food & lifestyle';
export interface Destination {
  id: string; name: string; country: string; latitude: number; longitude: number;
  description: string; image: string; category: Category; budget: number; season: string; popularity: number;
}
export interface GlobeHandle { zoom: (direction: number) => void; reset: () => void; }
export interface ScenePalette { coral: string; turquoise: string; atmosphere: string; }
