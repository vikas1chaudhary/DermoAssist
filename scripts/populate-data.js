// Script to populate Firestore with all required data
// Run with: node scripts/populate-data.js

import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCCdVVDU59tDSQ6Pk6L-wRfcche8kdoe5U",
  authDomain: "dermoassist-1dc61.firebaseapp.com",
  projectId: "dermoassist-1dc61",
  storageBucket: "dermoassist-1dc61.firebasestorage.app",
  messagingSenderId: "723492224226",
  appId: "1:723492224226:web:fe72a14a7d524c4bfe32bb",
  measurementId: "G-LL324X6DKJ"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Skin Types Data
const skinTypes = {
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

// Routines Data
const routines = [
  {
    id: 'oily-level1',
    skinType: 'oily',
    budgetLevel: 'level1',
    amRoutine: [
      {
        step: "Cleanser",
        product: "Honey and Lemon Cleanser (DIY)",
        instructions: "Mix 1 tsp honey with few drops lemon juice. Massage gently, rinse with cool water"
      },
      {
        step: "Toner",
        product: "Green Tea Toner (DIY)",
        instructions: "Brew green tea, let cool. Apply with cotton pad or spritz on face"
      },
      {
        step: "Moisturizer",
        product: "Aloe Vera Gel",
        instructions: "Apply thin layer of pure aloe vera gel to face and neck"
      },
      {
        step: "Sunscreen",
        product: "Physical Sunscreen (Zinc Oxide)",
        instructions: "Apply daily, even on cloudy days. Reapply every 2-3 hours"
      }
    ],
    pmRoutine: [
      {
        step: "Oil Cleansing",
        product: "Jojoba Oil",
        instructions: "Massage oil into dry skin for 1-2 minutes, remove with warm damp cloth"
      },
      {
        step: "Second Cleanser",
        product: "Honey Cleanser",
        instructions: "Cleanse thoroughly to remove all residue"
      },
      {
        step: "Treatment (2-3 times/week)",
        product: "Clay Mask",
        instructions: "Mix bentonite clay with water, apply for 10-15 minutes, rinse"
      },
      {
        step: "Moisturizer",
        product: "Aloe Vera Gel",
        instructions: "Apply before bed"
      }
    ],
    homeRemedies: [
      {
        title: "Honey and Lemon Cleanser",
        description: "Honey is antibacterial, lemon helps control oil. Mix 1 tsp honey with 2-3 drops lemon juice."
      },
      {
        title: "Green Tea Toner",
        description: "Brew green tea, let cool completely. Apply with cotton pad to reduce oiliness and inflammation."
      },
      {
        title: "Clay Mask",
        description: "Bentonite or kaolin clay mixed with water. Apply weekly to absorb excess oil and unclog pores."
      },
      {
        title: "Aloe Vera Gel",
        description: "Pure aloe vera gel is lightweight and non-comedogenic. Perfect for oily skin moisturization."
      }
    ],
    totalCost: "0"
  },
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
  },
  {
    id: 'dry-level2',
    skinType: 'dry',
    budgetLevel: 'level2',
    amRoutine: [
      {
        step: "Cleanser",
        product: "Gentle Cream Cleanser",
        instructions: "Apply to dry or damp face, massage gently, rinse with lukewarm water"
      },
      {
        step: "Toner",
        product: "Hydrating Toner with Hyaluronic Acid",
        instructions: "Apply with hands or cotton pad, pat gently"
      },
      {
        step: "Serum",
        product: "Hyaluronic Acid Serum",
        instructions: "Apply 2-3 drops to face and neck while skin is still damp"
      },
      {
        step: "Moisturizer",
        product: "Rich Cream Moisturizer",
        instructions: "Apply generously to face and neck"
      },
      {
        step: "Sunscreen",
        product: "SPF 30+ Moisturizing Sunscreen",
        instructions: "Apply as last step, reapply as needed"
      }
    ],
    pmRoutine: [
      {
        step: "First Cleanser",
        product: "Cleansing Oil or Balm",
        instructions: "Massage into dry skin, remove with warm damp cloth"
      },
      {
        step: "Second Cleanser",
        product: "Gentle Cream Cleanser",
        instructions: "Cleanse to remove all residue"
      },
      {
        step: "Treatment (2-3 times/week)",
        product: "Gentle Exfoliant",
        instructions: "Use lactic acid or enzyme exfoliant, avoid over-exfoliating"
      },
      {
        step: "Moisturizer",
        product: "Night Cream or Facial Oil",
        instructions: "Apply generous amount, can layer with facial oil for extra hydration"
      }
    ],
    totalCost: "999"
  },
  {
    id: 'normal-level2',
    skinType: 'normal',
    budgetLevel: 'level2',
    amRoutine: [
      {
        step: "Cleanser",
        product: "Gentle Cleanser",
        instructions: "Cleanse face with lukewarm water, pat dry"
      },
      {
        step: "Toner",
        product: "Balancing Toner",
        instructions: "Apply with cotton pad or hands"
      },
      {
        step: "Moisturizer",
        product: "Lightweight Moisturizer",
        instructions: "Apply evenly to face and neck"
      },
      {
        step: "Sunscreen",
        product: "SPF 30+ Sunscreen",
        instructions: "Apply daily, reapply as needed"
      }
    ],
    pmRoutine: [
      {
        step: "Cleanser",
        product: "Gentle Cleanser",
        instructions: "Remove makeup and cleanse thoroughly"
      },
      {
        step: "Treatment (2-3 times/week)",
        product: "Exfoliant",
        instructions: "Use AHA or BHA, start with 1-2 times per week"
      },
      {
        step: "Moisturizer",
        product: "Moisturizer",
        instructions: "Apply before bed"
      }
    ],
    totalCost: "999"
  },
  {
    id: 'combination-level2',
    skinType: 'combination',
    budgetLevel: 'level2',
    amRoutine: [
      {
        step: "Cleanser",
        product: "Gentle Cleanser",
        instructions: "Cleanse face, focus on T-zone"
      },
      {
        step: "Toner",
        product: "Balancing Toner",
        instructions: "Apply all over, can use different products for different zones"
      },
      {
        step: "Moisturizer",
        product: "Lightweight Gel or Lotion",
        instructions: "Apply lighter on T-zone, more on cheeks"
      },
      {
        step: "Sunscreen",
        product: "SPF 30+ Sunscreen",
        instructions: "Apply daily"
      }
    ],
    pmRoutine: [
      {
        step: "Cleanser",
        product: "Gentle Cleanser",
        instructions: "Double cleanse if wearing makeup"
      },
      {
        step: "Treatment",
        product: "Targeted Treatment (T-zone only)",
        instructions: "Apply oil-control products only to T-zone if needed"
      },
      {
        step: "Moisturizer",
        product: "Moisturizer",
        instructions: "Apply, heavier on dry areas"
      }
    ],
    totalCost: "999"
  },
  {
    id: 'sensitive-level2',
    skinType: 'sensitive',
    budgetLevel: 'level2',
    amRoutine: [
      {
        step: "Cleanser",
        product: "Gentle, Fragrance-free Cleanser",
        instructions: "Use lukewarm water, be very gentle"
      },
      {
        step: "Moisturizer",
        product: "Hypoallergenic Moisturizer",
        instructions: "Apply while skin is still slightly damp"
      },
      {
        step: "Sunscreen",
        product: "Mineral Sunscreen (Zinc/Titanium)",
        instructions: "Apply daily, mineral sunscreens are gentler"
      }
    ],
    pmRoutine: [
      {
        step: "Cleanser",
        product: "Gentle, Fragrance-free Cleanser",
        instructions: "Cleanse gently, avoid scrubbing"
      },
      {
        step: "Moisturizer",
        product: "Barrier-repairing Moisturizer",
        instructions: "Apply before bed, can use thicker formula"
      }
    ],
    totalCost: "999"
  }
];

async function populateFirestore() {
  try {
    console.log('🚀 Starting Firestore data population...\n');
    console.log('📝 This may take a few moments...\n');

    // Add skin types
    console.log('📋 Adding skin types...');
    let count = 0;
    for (const [skinType, data] of Object.entries(skinTypes)) {
      const docRef = doc(db, 'skinTypes', skinType);
      await setDoc(docRef, data);
      count++;
      console.log(`  ✅ Added: ${skinType} (${count}/${Object.keys(skinTypes).length})`);
    }

    // Add routines
    console.log('\n📋 Adding routines...');
    count = 0;
    for (const routine of routines) {
      const docRef = doc(db, 'routines', routine.id);
      await setDoc(docRef, routine);
      count++;
      console.log(`  ✅ Added: ${routine.id} (${count}/${routines.length})`);
    }

    console.log('\n✨ Firestore population complete!');
    console.log('\n📊 Summary:');
    console.log(`   ✅ Skin Types: ${Object.keys(skinTypes).length} documents`);
    console.log(`   ✅ Routines: ${routines.length} documents`);
    console.log('\n🎉 Your DermoAssist app is now fully functional!');
    console.log('\n💡 Next steps:');
    console.log('   1. Open http://localhost:3000');
    console.log('   2. Take the quiz');
    console.log('   3. View your personalized recommendations!');
    console.log('\n');

  } catch (error) {
    console.error('\n❌ Error populating Firestore:', error.message);
    console.log('\n⚠️  Troubleshooting:');
    console.log('   1. Make sure Firestore is enabled in Firebase Console');
    console.log('   2. Check that database is in test mode (allows read/write)');
    console.log('   3. Verify your internet connection');
    console.log('   4. Check Firebase Console for any error messages');
    console.log('\n💡 If test mode expired, update Firestore security rules:');
    console.log('   Go to Firestore Database > Rules and set:');
    console.log('   allow read, write: if request.time < timestamp.date(2025, 12, 31);');
    console.log('\n');
    process.exit(1);
  }
}

// Run the population
populateFirestore()
  .then(() => {
    console.log('✅ Script completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Script failed:', error);
    process.exit(1);
  });

