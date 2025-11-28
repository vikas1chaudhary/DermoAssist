# Firebase Setup Guide

This guide will help you set up Firebase for the DermoAssist application.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select an existing project
3. Follow the setup wizard to create your project

## Step 2: Enable Authentication

1. In your Firebase project, go to **Authentication** > **Sign-in method**
2. Enable **Email/Password** authentication
3. Save the changes

## Step 3: Create Firestore Database

1. Go to **Firestore Database** in your Firebase project
2. Click "Create database"
3. Start in **test mode** (you can change security rules later)
4. Choose a location for your database

## Step 4: Set Up Firestore Collections

Create the following collections with the structure below:

### Collection: `skinTypes`

Document ID: `oily`, `dry`, `normal`, `combination`, `sensitive`

Example document structure:
```json
{
  "causes": [
    "Overactive sebaceous glands",
    "Hormonal changes",
    "Genetics",
    "Humid climate"
  ],
  "solutions": [
    "Use oil-free, non-comedogenic products",
    "Cleanse twice daily with gentle cleanser",
    "Use lightweight, water-based moisturizers",
    "Exfoliate 2-3 times per week"
  ],
  "habits": [
    "Avoid over-washing your face",
    "Don't skip moisturizer",
    "Use sunscreen daily",
    "Change pillowcases regularly"
  ],
  "diet": [
    "Reduce processed foods",
    "Increase omega-3 fatty acids",
    "Stay hydrated",
    "Limit dairy intake"
  ]
}
```

### Collection: `products`

Example document structure:
```json
{
  "name": "Product Name",
  "description": "Product description",
  "ingredients": "Key ingredients list",
  "price": "₹499",
  "skinTypes": ["oily", "combination"],
  "budgetLevel": "level2",
  "buyLink": "https://example.com/product"
}
```

### Collection: `routines`

Example document structure:
```json
{
  "skinType": "oily",
  "budgetLevel": "level2",
  "amRoutine": [
    {
      "step": "Cleanser",
      "product": "Gentle Foaming Cleanser",
      "instructions": "Apply to wet face, massage gently, rinse"
    },
    {
      "step": "Toner",
      "product": "Alcohol-free Toner",
      "instructions": "Apply with cotton pad or hands"
    },
    {
      "step": "Moisturizer",
      "product": "Oil-free Moisturizer",
      "instructions": "Apply evenly to face and neck"
    },
    {
      "step": "Sunscreen",
      "product": "SPF 30+ Sunscreen",
      "instructions": "Apply as last step, reapply every 2 hours"
    }
  ],
  "pmRoutine": [
    {
      "step": "Cleanser",
      "product": "Gentle Foaming Cleanser",
      "instructions": "Remove makeup and cleanse thoroughly"
    },
    {
      "step": "Treatment",
      "product": "Salicylic Acid Serum",
      "instructions": "Apply to problem areas, avoid eye area"
    },
    {
      "step": "Moisturizer",
      "product": "Oil-free Night Moisturizer",
      "instructions": "Apply before bed"
    }
  ],
  "productIds": ["product-id-1", "product-id-2"],
  "totalCost": "999",
  "homeRemedies": [
    {
      "title": "Honey Mask",
      "description": "Apply raw honey to face, leave for 15 minutes, rinse"
    }
  ]
}
```

### Collection: `consultations`

This collection is automatically created when users take the quiz. No manual setup needed.

### Collection: `userRoutines`

This collection stores saved routines per user. Document ID should be the user's UID.

## Step 5: Get Firebase Configuration

1. Go to **Project Settings** (gear icon) > **General**
2. Scroll down to "Your apps"
3. Click the web icon (`</>`) to add a web app
4. Register your app with a nickname
5. Copy the Firebase configuration object

## Step 6: Update Firebase Config in Your App

1. Open `src/config/firebase.js`
2. Replace the placeholder values with your actual Firebase configuration:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

## Step 7: Set Up Security Rules (Optional but Recommended)

Go to **Firestore Database** > **Rules** and update with appropriate security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read their own consultations
    match /consultations/{consultationId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    // Users can read/write their own routines
    match /userRoutines/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Public read access for skinTypes, products, and routines
    match /skinTypes/{document=**} {
      allow read: if true;
    }
    
    match /products/{document=**} {
      allow read: if true;
    }
    
    match /routines/{document=**} {
      allow read: if true;
    }
  }
}
```

## Testing Your Setup

1. Run `npm install` to install dependencies
2. Update `src/config/firebase.js` with your Firebase config
3. Run `npm run dev` to start the development server
4. Try creating an account and taking the quiz
5. Check Firestore to see if data is being saved correctly

## Notes

- Make sure to populate at least one document in each collection (`skinTypes`, `products`, `routines`) for testing
- The app will work even with minimal data, but you'll need to add more content for a complete experience
- Consider using Firebase's import/export feature to backup your data structure

