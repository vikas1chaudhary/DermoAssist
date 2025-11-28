import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { diagnoseSkinType, getBudgetLevel } from '../../utils/skinTypeDiagnosis';
import { saveConsultation } from '../../services/firestoreService';
import { getCurrentUser } from '../../services/authService';

const SkinProfile = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({
    oiliness: '',
    poreSize: '',
    sensitivity: '',
    productReaction: '',
    tZone: '',
    cheeks: '',
    budget: ''
  });

  const questions = [
    {
      id: 'oiliness',
      question: 'How would you describe your skin\'s oiliness?',
      options: [
        { value: 'very-oily', label: 'Very Oily - Shiny throughout the day' },
        { value: 'oily', label: 'Oily - Gets shiny after a few hours' },
        { value: 'normal', label: 'Normal - Balanced, not too oily or dry' },
        { value: 'dry', label: 'Dry - Feels tight, especially after washing' },
        { value: 'very-dry', label: 'Very Dry - Flaky, rough, and tight' }
      ]
    },
    {
      id: 'poreSize',
      question: 'What is the size of your pores?',
      options: [
        { value: 'large', label: 'Large - Clearly visible, especially on nose and cheeks' },
        { value: 'medium', label: 'Medium - Visible but not prominent' },
        { value: 'small', label: 'Small - Barely visible' }
      ]
    },
    {
      id: 'sensitivity',
      question: 'How sensitive is your skin?',
      options: [
        { value: 'very-sensitive', label: 'Very Sensitive - Reacts to many products' },
        { value: 'sensitive', label: 'Sensitive - Sometimes reacts to products' },
        { value: 'not-sensitive', label: 'Not Sensitive - Rarely reacts to products' }
      ]
    },
    {
      id: 'productReaction',
      question: 'How often does your skin react to new products?',
      options: [
        { value: 'often', label: 'Often - Redness, itching, or breakouts' },
        { value: 'sometimes', label: 'Sometimes - Occasional reactions' },
        { value: 'rarely', label: 'Rarely - Almost never reacts' }
      ]
    },
    {
      id: 'tZone',
      question: 'How oily is your T-zone (forehead, nose, chin)?',
      options: [
        { value: 'very-oily', label: 'Very Oily' },
        { value: 'oily', label: 'Oily' },
        { value: 'normal', label: 'Normal' },
        { value: 'dry', label: 'Dry' }
      ]
    },
    {
      id: 'cheeks',
      question: 'How would you describe your cheeks?',
      options: [
        { value: 'very-dry', label: 'Very Dry' },
        { value: 'dry', label: 'Dry' },
        { value: 'normal', label: 'Normal' },
        { value: 'oily', label: 'Oily' }
      ]
    },
    {
      id: 'budget',
      question: 'What is your preferred budget level?',
      options: [
        { value: 'home-remedies', label: 'Level 1: Home Remedies (DIY & Lifestyle)' },
        { value: 'budget', label: 'Level 2: Budget Pro (Approx. ₹999/month)' },
        { value: 'premium', label: 'Level 3: Premium (₹1999+/month)' }
      ]
    }
  ];

  const handleAnswer = (value) => {
    const questionId = questions[currentStep].id;
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    const skinType = diagnoseSkinType(answers);
    const budgetLevel = getBudgetLevel(answers.budget);

    // Save consultation if user is logged in
    const user = await getCurrentUser();
    if (user) {
      await saveConsultation(user.uid, {
        skinType,
        budgetLevel,
        answers
      });
    }

    // Navigate to education page first, then recommendations
    navigate(`/education/${skinType}?budget=${budgetLevel}`);
  };

  const currentQuestion = questions[currentStep];
  const isAnswered = answers[currentQuestion.id] !== '';
  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="card">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">
                Question {currentStep + 1} of {questions.length}
              </span>
              <span className="text-sm font-medium text-gray-700">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-primary-600 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {currentQuestion.question}
            </h2>
            <div className="space-y-3">
              {currentQuestion.options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    answers[currentQuestion.id] === option.value
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center">
                    <div
                      className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                        answers[currentQuestion.id] === option.value
                          ? 'border-primary-600 bg-primary-600'
                          : 'border-gray-300'
                      }`}
                    >
                      {answers[currentQuestion.id] === option.value && (
                        <div className="w-2 h-2 rounded-full bg-white"></div>
                      )}
                    </div>
                    <span className="text-gray-900">{option.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button
              onClick={handleNext}
              disabled={!isAnswered}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentStep === questions.length - 1 ? 'Submit' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkinProfile;

