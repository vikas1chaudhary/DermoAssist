// This script helps set up Firestore collections
// Run this after Firebase is configured: node scripts/setup-firestore.js

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc } from 'firebase/firestore';
import firebaseConfig from '../src/config/firebase.js';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Sample data for skinTypes collection
const skinTypesData = {
  oily: {
    causes: [
      "Overactive sebaceous glands produce excess oil",
      "Hormonal changes during puberty, menstruation, or pregnancy",
      "Genetic predisposition",
      "Humid or hot climate",
      "Using harsh skincare products that strip natural oils"
    ],
    solutions: [
      "Use oil-free, non-comedogenic products",
      "Cleanse twice daily with a gentle, foaming cleanser",
      "Use lightweight, water-based moisturizers",
      "Exfoliate 2-3 times per week with salicylic acid or glycolic acid",
      "Use clay masks weekly to absorb excess oil",
      "Avoid heavy, oil-based products"
    ],
    habits: [
      "Don't over-wash your face (more than twice daily)",
      "Always use moisturizer, even if skin feels oily",
      "Use sunscreen daily (oil-free formulas)",
      "Change pillowcases regularly (2-3 times per week)",
      "Blot excess oil with oil-absorbing sheets during the day",
      "Avoid touching your face throughout the day"
    ],
    diet: [
      "Reduce intake of processed and fried foods",
      "Increase consumption of omega-3 fatty acids (fish, walnuts)",
      "Stay well-hydrated (8-10 glasses of water daily)",
      "Limit dairy intake if it triggers breakouts",
      "Eat more fruits and vegetables rich in antioxidants",
      "Consider reducing sugar and refined carbohydrates"
    ]
  },
  dry: {
    causes: [
      "Underactive sebaceous glands",
      "Aging (natural decrease in oil production)",
      "Harsh weather conditions (cold, wind)",
      "Over-cleansing or using harsh products",
      "Dehydration",
      "Certain medical conditions or medications"
    ],
    solutions: [
      "Use gentle, hydrating cleansers (cream or oil-based)",
      "Apply rich, emollient moisturizers immediately after cleansing",
      "Use facial oils or serums with hyaluronic acid",
      "Avoid alcohol-based toners and astringents",
      "Exfoliate gently once a week to remove dead skin",
      "Use humidifiers in dry environments"
    ],
    habits: [
      "Cleanse only once daily (evening) or use water in the morning",
      "Apply moisturizer while skin is still damp",
      "Use gentle, fragrance-free products",
      "Protect skin from harsh weather with scarves or hats",
      "Avoid long, hot showers that strip natural oils",
      "Pat skin dry instead of rubbing"
    ],
    diet: [
      "Increase healthy fats (avocado, nuts, olive oil)",
      "Stay well-hydrated (water, herbal teas)",
      "Eat foods rich in omega-3s (salmon, flaxseeds)",
      "Include foods with vitamin E (almonds, spinach)",
      "Consume foods with hyaluronic acid (bone broth, soy)"
    ]
  },
  combination: {
    causes: [
      "Mixed skin characteristics in different facial zones",
      "T-zone (forehead, nose, chin) has more oil glands",
      "Cheeks and eye area are typically drier",
      "Genetic factors",
      "Hormonal fluctuations"
    ],
    solutions: [
      "Use different products for different areas (multi-masking)",
      "Use gel or lightweight lotion moisturizers",
      "Apply oil-control products only to T-zone",
      "Use hydrating products on drier areas (cheeks)",
      "Balance exfoliation (2-3 times per week)",
      "Use gentle, pH-balanced cleansers"
    ],
    habits: [
      "Apply different treatments to different zones",
      "Use blotting papers on T-zone only",
      "Moisturize cheeks more heavily than T-zone",
      "Use sunscreen suitable for combination skin",
      "Don't skip moisturizer on any area",
      "Change skincare routine seasonally if needed"
    ],
    diet: [
      "Balanced diet with variety of nutrients",
      "Stay hydrated",
      "Moderate intake of all food groups",
      "Pay attention to how different foods affect different areas"
    ]
  },
  sensitive: {
    causes: [
      "Thin or compromised skin barrier",
      "Genetic predisposition",
      "Environmental factors (pollution, weather)",
      "Overuse of harsh products",
      "Underlying skin conditions (rosacea, eczema)",
      "Allergic reactions"
    ],
    solutions: [
      "Use fragrance-free, hypoallergenic products",
      "Patch test all new products before full use",
      "Use gentle, soap-free cleansers",
      "Apply soothing, barrier-repairing moisturizers",
      "Avoid harsh exfoliants (use enzyme-based if needed)",
      "Use products with minimal ingredient lists"
    ],
    habits: [
      "Always patch test new products for 48 hours",
      "Introduce one new product at a time",
      "Avoid hot water when cleansing",
      "Use lukewarm water for all skincare",
      "Be gentle - avoid scrubbing or rubbing",
      "Keep a product diary to identify triggers"
    ],
    diet: [
      "Identify and avoid food triggers",
      "Include anti-inflammatory foods (turmeric, ginger)",
      "Stay hydrated",
      "Consider probiotics for gut-skin health",
      "Limit alcohol and spicy foods if they trigger reactions"
    ]
  },
  normal: {
    causes: [
      "Balanced sebum production",
      "Good genetic factors",
      "Proper skincare routine",
      "Healthy lifestyle habits"
    ],
    solutions: [
      "Maintain current routine with balanced products",
      "Use gentle cleansers",
      "Apply lightweight to medium-weight moisturizers",
      "Exfoliate 1-2 times per week",
      "Use sunscreen daily",
      "Preventive care to maintain balance"
    ],
    habits: [
      "Maintain consistent skincare routine",
      "Don't over-treat or over-cleanse",
      "Protect skin from sun damage",
      "Get adequate sleep and manage stress",
      "Stay hydrated",
      "Regular exercise for healthy circulation"
    ],
    diet: [
      "Maintain balanced, varied diet",
      "Stay hydrated",
      "Include antioxidants (berries, green tea)",
      "Moderate all food groups",
      "Limit processed foods"
    ]
  }
};

// Sample routines data
const routinesData = [
  {
    id: 'oily-level2',
    skinType: 'oily',
    budgetLevel: 'level2',
    amRoutine: [
      {
        step: "Cleanser",
        product: "Gentle Foaming Cleanser",
        instructions: "Wet face with lukewarm water. Apply cleanser, massage gently for 30 seconds, rinse thoroughly"
      },
      {
        step: "Toner",
        product: "Alcohol-free Balancing Toner",
        instructions: "Apply with cotton pad or pat with hands. Focus on T-zone"
      },
      {
        step: "Moisturizer",
        product: "Oil-free Gel Moisturizer",
        instructions: "Apply evenly to face and neck. Use lightweight formula"
      },
      {
        step: "Sunscreen",
        product: "SPF 30+ Oil-free Sunscreen",
        instructions: "Apply as last step. Reapply every 2-3 hours if outdoors"
      }
    ],
    pmRoutine: [
      {
        step: "First Cleanser",
        product: "Micellar Water or Oil Cleanser",
        instructions: "Remove makeup and sunscreen. Use cotton pad or massage gently"
      },
      {
        step: "Second Cleanser",
        product: "Gentle Foaming Cleanser",
        instructions: "Cleanse thoroughly to remove all residue"
      },
      {
        step: "Treatment",
        product: "Salicylic Acid Serum (2-3 times/week)",
        instructions: "Apply to problem areas. Start with 2-3 times per week, increase gradually"
      },
      {
        step: "Moisturizer",
        product: "Oil-free Night Moisturizer",
        instructions: "Apply before bed. Can be slightly heavier than morning moisturizer"
      }
    ],
    totalCost: "999"
  },
  {
    id: 'dry-level1',
    skinType: 'dry',
    budgetLevel: 'level1',
    amRoutine: [
      {
        step: "Gentle Cleansing",
        product: "Honey Cleanser (DIY)",
        instructions: "Mix 1 tsp raw honey with warm water. Massage gently, rinse with lukewarm water"
      },
      {
        step: "Hydrating Toner",
        product: "Rose Water",
        instructions: "Spritz or pat rose water on face"
      },
      {
        step: "Moisturizer",
        product: "Coconut Oil or Shea Butter",
        instructions: "Apply thin layer to face and neck. Use sparingly"
      },
      {
        step: "Sunscreen",
        product: "Physical Sunscreen (Zinc Oxide)",
        instructions: "Apply daily, even on cloudy days"
      }
    ],
    pmRoutine: [
      {
        step: "Oil Cleansing",
        product: "Jojoba or Sweet Almond Oil",
        instructions: "Massage oil into dry skin for 1-2 minutes, then remove with warm, damp cloth"
      },
      {
        step: "Hydrating Mask (2-3 times/week)",
        product: "Honey and Avocado Mask",
        instructions: "Mix 1 tbsp honey with 1/2 mashed avocado. Apply for 15 minutes, rinse"
      },
      {
        step: "Moisturizer",
        product: "Heavy Cream or Oil",
        instructions: "Apply generous amount before bed. Consider adding a drop of facial oil"
      }
    ],
    homeRemedies: [
      {
        title: "Honey Cleanser",
        description: "Raw honey has antibacterial properties and is naturally moisturizing. Use as gentle cleanser."
      },
      {
        title: "Avocado Mask",
        description: "Rich in healthy fats and vitamins. Mash 1/4 avocado, apply for 15 minutes, rinse."
      },
      {
        title: "Oatmeal Soak",
        description: "Grind 2 tbsp oats, mix with warm water to form paste. Apply for 10 minutes to soothe dry skin."
      },
      {
        title: "Cucumber Toner",
        description: "Blend cucumber, strain juice. Apply with cotton pad to hydrate and refresh skin."
      }
    ],
    totalCost: "0"
  }
];

// Function to set up Firestore
async function setupFirestore() {
  try {
    console.log('Setting up Firestore collections...');
    
    // Add skin types
    console.log('Adding skin types...');
    for (const [skinType, data] of Object.entries(skinTypesData)) {
      const docRef = doc(db, 'skinTypes', skinType);
      await setDoc(docRef, data);
      console.log(`✓ Added ${skinType} skin type`);
    }
    
    // Add routines
    console.log('Adding routines...');
    for (const routine of routinesData) {
      const docRef = doc(db, 'routines', routine.id);
      await setDoc(docRef, routine);
      console.log(`✓ Added routine: ${routine.id}`);
    }
    
    console.log('\n✅ Firestore setup complete!');
    console.log('You can now use the application.');
    
  } catch (error) {
    console.error('Error setting up Firestore:', error);
    console.log('\n⚠️  Make sure:');
    console.log('1. Firebase config is correct');
    console.log('2. Firestore is enabled in Firebase Console');
    console.log('3. You have proper permissions');
  }
}

// Run setup
setupFirestore();

