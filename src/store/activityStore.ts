import { create } from 'zustand';

export interface Activity {
  id: string;
  title: string;
  description: string;
  co2Saved: number; // kg
  moneySaved: number; // local currency (e.g. ₹)
  difficulty: 'Easy' | 'Medium' | 'Hard';
  completedAt?: string;
  category: 'Transport' | 'Food' | 'Energy' | 'Shopping';
  points: number;
}

interface ActivityState {
  completedActivities: Activity[];
  availableInterventions: Activity[];
  completeActivity: (activity: Activity) => void;
  dismissIntervention: (activityId: string) => void;
}

const initialInterventions: Activity[] = [
  {
    id: 'int-1',
    title: 'Take the Metro Tomorrow',
    description: 'Instead of your usual cab ride to work, the metro is faster and greener.',
    co2Saved: 4.3,
    moneySaved: 250,
    difficulty: 'Easy',
    category: 'Transport',
    points: 15
  },
  {
    id: 'int-2',
    title: 'Local Restaurant Pickup',
    description: 'Picking up your food saves delivery emissions and extra fees.',
    co2Saved: 1.8,
    moneySaved: 80,
    difficulty: 'Medium',
    category: 'Food',
    points: 10
  },
  {
    id: 'int-3',
    title: 'Switch to LED Bulbs',
    description: 'Replace your 3 most used bulbs with LEDs.',
    co2Saved: 12.5,
    moneySaved: 450,
    difficulty: 'Easy',
    category: 'Energy',
    points: 25
  }
];

export const useActivityStore = create<ActivityState>((set) => ({
  completedActivities: [],
  availableInterventions: initialInterventions,
  completeActivity: (activity) => set((state) => {
    const completed = { ...activity, completedAt: new Date().toISOString() };
    return {
      completedActivities: [completed, ...state.completedActivities],
      availableInterventions: state.availableInterventions.filter(a => a.id !== activity.id)
    };
  }),
  dismissIntervention: (activityId) => set((state) => ({
    availableInterventions: state.availableInterventions.filter(a => a.id !== activityId)
  }))
}));
