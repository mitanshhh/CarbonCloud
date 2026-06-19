// Mock Data for CarbonOS

export const MOCK_HISTORY = [
  { month: 'Jan', co2: 420 },
  { month: 'Feb', co2: 390 },
  { month: 'Mar', co2: 410 },
  { month: 'Apr', co2: 350 },
  { month: 'May', co2: 320 },
  { month: 'Jun', co2: 280 }, // Decreasing trend
];

export const MOCK_CATEGORIES = [
  { name: 'Transport', value: 45, color: '#3b82f6' },
  { name: 'Food', value: 30, color: '#10b981' },
  { name: 'Energy', value: 15, color: '#f59e0b' },
  { name: 'Shopping', value: 10, color: '#8b5cf6' },
];

export const MOCK_CHALLENGES = [
  {
    id: 'chal-1',
    title: 'Zero Delivery Weekend',
    participants: 12,
    target: 50, // kg
    current: 34,
    daysLeft: 2
  },
  {
    id: 'chal-2',
    title: 'Metro Commuters Club',
    participants: 45,
    target: 200,
    current: 180,
    daysLeft: 5
  }
];

export const MOCK_OFFSETS = [
  {
    id: 'off-1',
    title: 'Solar Panel in Rajasthan',
    location: 'Rajasthan, India',
    impact: 'Prevents 2.5 tonnes of CO2 per year',
    price: 1500, // INR
    progress: 85,
    image: 'https://images.unsplash.com/photo-1509391366360-12009a3258d4?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'off-2',
    title: 'Tree Plantation in Nagpur',
    location: 'Nagpur, India',
    impact: 'Restores degraded local forests',
    price: 500,
    progress: 40,
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80'
  }
];
