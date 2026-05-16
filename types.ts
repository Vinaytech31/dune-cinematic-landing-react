
export interface LoreItem {
  id: string;
  title: string;
  description: string;
  category: 'History' | 'Factions' | 'Technology';
  image: string;
}

export enum AppSection {
  HOME = 'HOME',
  TRAVELS = 'TRAVELS',
  LORE = 'LORE',
  FACTION = 'FACTION'
}
