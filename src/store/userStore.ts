import { create } from 'zustand';

export type Archetype = 'Urban Commuter' | 'Frequent Flyer' | 'Home Chef' | 'Conscious Shopper' | 'Student Saver' | null;

interface UserState {
  isOnboarded: boolean;
  archetype: Archetype;
  ecoScore: number;
  baselineCarbon: number; // kg CO2 per month
  name: string;
  setOnboarded: (status: boolean) => void;
  setArchetype: (archetype: Archetype) => void;
  updateScore: (change: number) => void;
  setName: (name: string) => void;
  reset: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  isOnboarded: false,
  archetype: null,
  ecoScore: 450, // Starting default score
  baselineCarbon: 400,
  name: 'Eco Warrior',
  setOnboarded: (status) => set({ isOnboarded: status }),
  setArchetype: (archetype) => {
    // Generate an initial score based on archetype
    let initialScore = 450;
    if (archetype === 'Urban Commuter') initialScore = 520;
    if (archetype === 'Frequent Flyer') initialScore = 380;
    if (archetype === 'Home Chef') initialScore = 580;
    if (archetype === 'Conscious Shopper') initialScore = 610;
    if (archetype === 'Student Saver') initialScore = 650;
    
    set({ archetype, ecoScore: initialScore, isOnboarded: true });
  },
  updateScore: (change) => set((state) => ({ 
    ecoScore: Math.min(850, Math.max(0, state.ecoScore + change)) 
  })),
  setName: (name) => set({ name }),
  reset: () => set({ isOnboarded: false, archetype: null, ecoScore: 450 })
}));
