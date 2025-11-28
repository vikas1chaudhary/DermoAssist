import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { getSkinTypeInfo } from '../../services/firestoreService';
import { FaLightbulb, FaAppleAlt, FaHeart, FaArrowRight } from 'react-icons/fa';

const Education = () => {
  const { skinType } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [skinInfo, setSkinInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const budgetLevel = new URLSearchParams(location.search).get('budget') || 'level1';

  useEffect(() => {
    const fetchSkinInfo = async () => {
      setLoading(true);
      const result = await getSkinTypeInfo(skinType);
      
      if (result.success) {
        setSkinInfo(result.data);
      } else {
        setError(result.error || 'Failed to load skin type information');
      }
      setLoading(false);
    };

    fetchSkinInfo();
  }, [skinType]);

  const handleContinue = () => {
    navigate(`/recommendations/${skinType}/${budgetLevel}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !skinInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Skin type information not found'}</p>
          <button onClick={() => navigate('/quiz')} className="btn-primary">
            Retake Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Understanding {skinType.charAt(0).toUpperCase() + skinType.slice(1)} Skin
          </h1>
          <p className="text-gray-600">Learn about your skin type and how to care for it</p>
        </div>

        {/* Causes Section */}
        {skinInfo.causes && (
          <div className="card mb-6">
            <h2 className="text-2xl font-semibold mb-4 flex items-center">
              <FaLightbulb className="mr-2 text-primary-600" />
              Causes & Characteristics
            </h2>
            <div className="prose max-w-none">
              {Array.isArray(skinInfo.causes) ? (
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  {skinInfo.causes.map((cause, index) => (
                    <li key={index}>{cause}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-700">{skinInfo.causes}</p>
              )}
            </div>
          </div>
        )}

        {/* Solutions Section */}
        {skinInfo.solutions && (
          <div className="card mb-6">
            <h2 className="text-2xl font-semibold mb-4 flex items-center">
              <FaHeart className="mr-2 text-primary-600" />
              Solutions & Care Tips
            </h2>
            <div className="prose max-w-none">
              {Array.isArray(skinInfo.solutions) ? (
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  {skinInfo.solutions.map((solution, index) => (
                    <li key={index}>{solution}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-700">{skinInfo.solutions}</p>
              )}
            </div>
          </div>
        )}

        {/* Habits Section */}
        {skinInfo.habits && (
          <div className="card mb-6">
            <h2 className="text-2xl font-semibold mb-4">Healthy Habits</h2>
            <div className="prose max-w-none">
              {Array.isArray(skinInfo.habits) ? (
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  {skinInfo.habits.map((habit, index) => (
                    <li key={index}>{habit}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-700">{skinInfo.habits}</p>
              )}
            </div>
          </div>
        )}

        {/* Diet Section */}
        {skinInfo.diet && (
          <div className="card mb-6">
            <h2 className="text-2xl font-semibold mb-4 flex items-center">
              <FaAppleAlt className="mr-2 text-primary-600" />
              Dietary Recommendations
            </h2>
            <div className="prose max-w-none">
              {Array.isArray(skinInfo.diet) ? (
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  {skinInfo.diet.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-700">{skinInfo.diet}</p>
              )}
            </div>
          </div>
        )}

        {/* Continue Button */}
        <div className="text-center mt-8">
          <button
            onClick={handleContinue}
            className="btn-primary text-lg py-3 px-8 inline-flex items-center"
          >
            View My Personalized Routine
            <FaArrowRight className="ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Education;

