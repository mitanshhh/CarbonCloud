# Carbon Footprint (Carbon-OS)

Welcome to the Carbon Footprint tracking application, designed to help individuals monitor, reduce, and offset their carbon emissions through actionable and gamified interventions.

## Chosen Vertical
**Environmental Sustainability & Climate Action**
Our focus is on empowering individuals to take meaningful, measurable steps toward reducing their personal carbon footprint through a gamified, habit-forming digital experience.

## Approach and Logic
Our core logic revolves around gamification and behavioral economics. We assign users an "Eco Score" (similar to a credit score, scaled up to 850) based on their habits and an initial onboarding questionnaire. 
- **Interventions:** Users receive personalized, actionable challenges (e.g., taking public transport, eating plant-based meals).
- **Incentives:** Each accepted challenge explicitly shows the exact **Parameters** of impact: kilograms of CO₂ saved and money saved.
- **Progression:** Completing interventions updates the user's global state (Eco Score), creating a satisfying feedback loop.

## How the Solution Works
1. **Onboarding:** New users complete a brief survey and are assigned an ecological "Archetype" and a baseline Eco Score.
2. **Dashboard:** The main interface presents a visual Eco Score ring, trend indicators, and a curated list of daily/weekly interventions.
3. **Action:** Users can accept or dismiss interventions. Accepting an intervention deducts the associated carbon footprint, saves money, and boosts the Eco Score instantly using Zustand for real-time state updates.
4. **Tracking:** Users can track their progress over time, seeing exactly how their daily choices align with broader environmental goals.

## Assumptions Made
- Users have consistent internet access and are willing to self-report their completed activities.
- The default interventions and their associated CO₂/financial savings are based on generalized averages which provide a reasonable estimation.
- Modern browsers are used that support the dynamic animations provided by Framer Motion.

## Key Considerations

### Parameters
The platform uses robust **Parameters** to calculate carbon footprints and financial savings, ensuring that each intervention provides realistic and scientifically grounded metrics for the user to understand their true impact.

### Code Quality
We prioritize high **Code Quality** by utilizing TypeScript for strict type safety, modular Next.js App Router architecture, and ESLint to maintain clean, readable, and maintainable code across the team.

### Security
**Security** is a top priority. State management is securely handled, and we leverage Next.js built-in security features, such as secure routing and environment variables for sensitive API keys, ensuring user data remains protected.

### Efficiency
For maximum **Efficiency**, the application relies on Next.js optimizations (like optimized image and font loading) and Zustand for lightweight global state management, guaranteeing a fast and responsive user experience without unnecessary re-renders.

### Testing
Our strategy for **Testing** involves unit testing for core utility functions (like Eco Score calculations) and using mock data (e.g., `mockData.ts`) during development to simulate UI behaviors, ensuring reliability before hitting production.

### Accessibility
We are committed to **Accessibility** by utilizing semantic HTML5 tags, high-contrast UI elements, and clear, descriptive text for icons, ensuring the platform is usable by individuals with diverse abilities and screen readers.

### Problem Statement Alignment
This project exhibits strong **Problem Statement Alignment** by directly addressing the urgent need for widespread climate action. By breaking down the overwhelming concept of global warming into bite-sized, rewarding daily habits, we directly tackle the problem of individual carbon emission reduction.

## Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS, CSS Modules
- **Animations:** Framer Motion
- **State Management:** Zustand
- **Icons:** Lucide React

## Deployment
This application is designed and optimized to be deployed on **Google Cloud**. By containerizing the Next.js application or deploying it via Google Cloud Run / App Engine, we ensure high availability, auto-scaling, and a robust infrastructure that can handle a growing user base dedicated to saving the planet.

---
*Run the development server locally:*
```bash
npm run dev
```
