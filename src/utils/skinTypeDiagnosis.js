// Skin type diagnosis logic based on quiz answers
export const diagnoseSkinType = (answers) => {
  const scores = {
    oily: 0,
    dry: 0,
    normal: 0,
    combination: 0,
    sensitive: 0
  };

  // Question 1: Oiliness
  if (answers.oiliness === 'very-oily') {
    scores.oily += 3;
    scores.combination += 1;
  } else if (answers.oiliness === 'oily') {
    scores.oily += 2;
    scores.combination += 2;
  } else if (answers.oiliness === 'normal') {
    scores.normal += 2;
  } else if (answers.oiliness === 'dry') {
    scores.dry += 2;
  } else if (answers.oiliness === 'very-dry') {
    scores.dry += 3;
  }

  // Question 2: Pore size
  if (answers.poreSize === 'large') {
    scores.oily += 2;
    scores.combination += 1;
  } else if (answers.poreSize === 'medium') {
    scores.normal += 1;
    scores.combination += 1;
  } else if (answers.poreSize === 'small') {
    scores.dry += 2;
  }

  // Question 3: Sensitivity
  if (answers.sensitivity === 'very-sensitive') {
    scores.sensitive += 3;
  } else if (answers.sensitivity === 'sensitive') {
    scores.sensitive += 2;
  } else if (answers.sensitivity === 'not-sensitive') {
    scores.normal += 1;
  }

  // Question 4: Product reaction
  if (answers.productReaction === 'often') {
    scores.sensitive += 3;
  } else if (answers.productReaction === 'sometimes') {
    scores.sensitive += 1;
    scores.combination += 1;
  }

  // Question 5: T-zone oiliness
  if (answers.tZone === 'very-oily') {
    scores.combination += 3;
    scores.oily += 1;
  } else if (answers.tZone === 'oily') {
    scores.combination += 2;
  } else if (answers.tZone === 'normal') {
    scores.normal += 1;
  }

  // Question 6: Cheek dryness
  if (answers.cheeks === 'very-dry') {
    scores.dry += 2;
    scores.combination += 1;
  } else if (answers.cheeks === 'dry') {
    scores.dry += 1;
    scores.combination += 1;
  }

  // Find the skin type with highest score
  const maxScore = Math.max(...Object.values(scores));
  const skinType = Object.keys(scores).find(key => scores[key] === maxScore);

  return skinType || 'normal';
};

// Budget level mapping
export const getBudgetLevel = (budget) => {
  if (budget === 'home-remedies') return 'level1';
  if (budget === 'budget') return 'level2';
  if (budget === 'premium') return 'level3';
  return 'level1';
};

