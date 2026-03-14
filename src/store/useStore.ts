import { create } from 'zustand';
import { WardrobeItem } from '../components/wardrobe/WardrobeCard';

export interface SavedOutfit {
  id: string;
  image: string;
  suggestedBy: string;
  timestamp: string;
}

export interface StylingHistoryItem {
  id: string;
  userImage: string;
  clothingImage: string;
  resultImage: string;
  timestamp: string;
}

interface AppState {
  wardrobeItems: WardrobeItem[];
  savedOutfits: SavedOutfit[];
  stylingHistory: StylingHistoryItem[];

  isAuthenticated: boolean;

  // Actions
  login: () => void;
  logout: () => void;
  addWardrobeItems: (items: Omit<WardrobeItem, 'id'>[]) => void;
  updateWardrobeItem: (id: string, updates: Partial<WardrobeItem>) => void;
  deleteWardrobeItem: (id: string) => void;
  saveOutfit: (outfit: Omit<SavedOutfit, 'id' | 'timestamp'>) => void;
  removeSavedOutfit: (id: string) => void;
  addStylingHistory: (history: Omit<StylingHistoryItem, 'id' | 'timestamp'>) => void;
}

const INITIAL_WARDROBE: WardrobeItem[] = [
  {
    id: "1",
    name: "White Silk Blouse",
    category: "Tops",
    brand: "Everlane",
    color: "White",
    description: "A classic white silk blouse, perfect for office or evening wear.",
    image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?q=80&w=400"
  },
  {
    id: "2",
    name: "Black Tailored Trousers",
    category: "Bottoms",
    brand: "Theory",
    color: "Black",
    description: "High-waisted black tailored trousers with a straight leg fit.",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=400"
  }
];

export const useStore = create<AppState>((set) => ({
  wardrobeItems: INITIAL_WARDROBE,
  savedOutfits: [],
  stylingHistory: [],
  isAuthenticated: false,

  login: () => set({ isAuthenticated: true }),
  logout: () => set({ isAuthenticated: false }),

  addWardrobeItems: (newItems) => set((state) => {
    const itemsWithIds = newItems.map(item => ({
      ...item,
      id: Math.random().toString(36).substring(2, 9)
    }));
    return { wardrobeItems: [...state.wardrobeItems, ...itemsWithIds] };
  }),

  updateWardrobeItem: (id, updates) => set((state) => ({
    wardrobeItems: state.wardrobeItems.map(item =>
      item.id === id ? { ...item, ...updates } : item
    )
  })),

  deleteWardrobeItem: (id) => set((state) => ({
    wardrobeItems: state.wardrobeItems.filter(item => item.id !== id)
  })),

  saveOutfit: (outfit) => set((state) => ({
    savedOutfits: [
      {
        ...outfit,
        id: Math.random().toString(36).substring(2, 9),
        timestamp: new Date().toISOString()
      },
      ...state.savedOutfits
    ]
  })),

  removeSavedOutfit: (id) => set((state) => ({
    savedOutfits: state.savedOutfits.filter(outfit => outfit.id !== id)
  })),

  addStylingHistory: (history) => set((state) => ({
    stylingHistory: [
      {
        ...history,
        id: Math.random().toString(36).substring(2, 9),
        timestamp: new Date().toISOString()
      },
      ...state.stylingHistory
    ]
  }))
}));
