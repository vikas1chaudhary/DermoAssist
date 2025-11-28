# DermoAssist: A Personalized Skincare Recommendation Platform

A comprehensive, data-driven web application that offers personalized skincare routines based on an individual's specific skin type and budget constraints.

## Features

- **Skin Type Assessment**: Interactive, symptom-based questionnaire to determine skin type
- **Comprehensive Education**: Research-backed information on causes, solutions, habits, and dietary tips
- **Tiered Recommendation System**: Three budget-focused solution plans
  - Level 1: Home Remedies (DIY & lifestyle changes)
  - Level 2: Budget Pro (Approx. ₹999/month)
  - Level 3: Premium (₹1999+ / month)
- **Routine Generation**: Complete day-by-day (AM/PM) skincare regimen
- **User Authentication**: Save consultation results and routines

## Tech Stack

- **Frontend**: React.js, JavaScript (ES6+), HTML5, CSS, Tailwind CSS
- **Backend**: Google Firebase Firestore
- **Authentication**: Firebase Authentication
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up Firebase:
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Copy your Firebase configuration
   - Update `src/config/firebase.js` with your Firebase credentials

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── components/          # Reusable UI components
├── modules/            # Main application modules
│   ├── SkinProfile/    # Quiz module
│   ├── Education/      # Content & Education module
│   ├── Recommendations/# Recommendation Engine
│   └── Dashboard/      # User Dashboard
├── config/             # Configuration files
├── services/           # Firebase services
├── utils/              # Utility functions
└── App.jsx             # Main App component
```

## Firebase Setup

1. Create collections in Firestore:
   - `skinTypes`: Skin type information and educational content
   - `products`: Product database with details
   - `routines`: Pre-defined routines by skin type and budget
   - `consultations`: User consultation history

## License

This project is part of a Bachelor of Technology degree program.

