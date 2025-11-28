# Quick Start Guide

Get your DermoAssist application up and running in minutes!

## Prerequisites

- Node.js (v16 or higher) - [Download](https://nodejs.org/)
- npm (comes with Node.js)
- A Firebase account - [Sign up](https://firebase.google.com/)

## Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages including React, Firebase, React Router, and Tailwind CSS.

## Step 2: Set Up Firebase

1. **Create a Firebase Project:**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Add project"
   - Follow the setup wizard

2. **Enable Authentication:**
   - In Firebase Console, go to **Authentication** > **Sign-in method**
   - Enable **Email/Password**
   - Click Save

3. **Create Firestore Database:**
   - Go to **Firestore Database**
   - Click "Create database"
   - Start in **test mode** (for development)
   - Choose your database location

4. **Get Firebase Configuration:**
   - Go to **Project Settings** (gear icon) > **General**
   - Scroll to "Your apps" and click the web icon (`</>`)
   - Register your app
   - Copy the `firebaseConfig` object

5. **Update Firebase Config:**
   - Open `src/config/firebase.js`
   - Replace the placeholder values with your actual Firebase configuration

## Step 3: Populate Firestore Data

You need to create collections and add sample data. See `FIREBASE_SETUP.md` for detailed instructions and `SAMPLE_DATA.md` for example data structures.

**Minimum required collections:**
- `skinTypes` - At least one document (oily, dry, normal, combination, or sensitive)
- `routines` - At least one routine matching a skin type and budget level
- `products` - Optional, but recommended for better experience

**Quick test setup:**
1. Create a document in `skinTypes` collection with ID `oily`
2. Add the sample data from `SAMPLE_DATA.md`
3. Create a document in `routines` collection with:
   - `skinType`: "oily"
   - `budgetLevel`: "level2"
   - Add the sample routine structure

## Step 4: Run the Application

```bash
npm run dev
```

The application will start on `http://localhost:3000`

## Step 5: Test the Application

1. **Home Page:** Visit `http://localhost:3000` - You should see the landing page
2. **Take Quiz:** Click "Start Your Skin Assessment" and complete the quiz
3. **View Education:** After quiz, you'll see education content (if data is in Firestore)
4. **View Recommendations:** Click through to see your personalized routine
5. **Sign Up:** Create an account to save your routine
6. **Dashboard:** View saved routines and consultation history

## Troubleshooting

### Firebase Connection Issues
- Verify your Firebase config in `src/config/firebase.js`
- Check that Firestore is enabled in Firebase Console
- Ensure Authentication is enabled

### No Data Showing
- Check that you've created documents in Firestore collections
- Verify collection names match exactly: `skinTypes`, `routines`, `products`
- Check browser console for errors

### Build Errors
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again
- Check Node.js version: `node --version` (should be v16+)

### Port Already in Use
- Change the port in `vite.config.js`:
  ```javascript
  server: {
    port: 3001, // Change to available port
  }
  ```

## Next Steps

1. **Add More Content:** Populate Firestore with more skin types, products, and routines
2. **Customize Styling:** Modify `tailwind.config.js` and components
3. **Add Features:** Implement future scope features from your abstract
4. **Deploy:** Use Firebase Hosting or Vercel to deploy your app

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
Dermoassist/
├── src/
│   ├── components/       # Reusable UI components
│   ├── modules/          # Main application modules
│   │   ├── SkinProfile/  # Quiz module
│   │   ├── Education/    # Education content
│   │   ├── Recommendations/ # Routine display
│   │   └── Dashboard/    # User dashboard
│   ├── config/           # Firebase configuration
│   ├── services/         # Firebase services
│   ├── utils/            # Utility functions
│   └── App.jsx           # Main app component
├── public/               # Static assets
├── package.json          # Dependencies
└── vite.config.js       # Vite configuration
```

## Need Help?

- Check `FIREBASE_SETUP.md` for detailed Firebase setup
- See `SAMPLE_DATA.md` for example Firestore data structures
- Review `README.md` for project overview

Happy coding! 🚀

