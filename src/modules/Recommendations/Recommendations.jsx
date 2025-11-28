import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRoutine, getProducts, saveUserRoutine } from '../../services/firestoreService';
import { getCurrentUser } from '../../services/authService';
import { FaSun, FaMoon, FaRupeeSign, FaShoppingCart, FaSave } from 'react-icons/fa';

const Recommendations = () => {
  const { skinType, budgetLevel } = useParams();
  const navigate = useNavigate();
  const [routine, setRoutine] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      
      // Fetch routine
      const routineResult = await getRoutine(skinType, budgetLevel);
      if (routineResult.success) {
        setRoutine(routineResult.data);
        
        // Fetch products if routine has product IDs
        if (routineResult.data.productIds && routineResult.data.productIds.length > 0) {
          const productPromises = routineResult.data.productIds.map(async (productId) => {
            // In a real app, you'd fetch individual products by ID
            // For now, we'll fetch all products and filter
            const productsResult = await getProducts(skinType, budgetLevel);
            return productsResult.success ? productsResult.data : [];
          });
          
          const productArrays = await Promise.all(productPromises);
          const allProducts = productArrays.flat();
          setProducts(allProducts);
        }
      } else {
        setError(routineResult.error || 'Failed to load routine');
      }
      
      setLoading(false);
    };

    fetchData();
  }, [skinType, budgetLevel]);

  const handleSaveRoutine = async () => {
    const user = await getCurrentUser();
    if (!user) {
      navigate('/login');
      return;
    }

    setSaving(true);
    const result = await saveUserRoutine(user.uid, {
      skinType,
      budgetLevel,
      routine,
      products,
      savedAt: new Date().toISOString()
    });

    if (result.success) {
      alert('Routine saved successfully!');
    } else {
      alert('Failed to save routine: ' + result.error);
    }
    setSaving(false);
  };

  const getBudgetLabel = (level) => {
    const labels = {
      level1: 'Home Remedies',
      level2: 'Budget Pro (₹999/month)',
      level3: 'Premium (₹1999+/month)'
    };
    return labels[level] || level;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !routine) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Routine not found'}</p>
          <button onClick={() => navigate('/quiz')} className="btn-primary">
            Retake Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Your Personalized Skincare Routine
          </h1>
          <p className="text-gray-600">
            {skinType.charAt(0).toUpperCase() + skinType.slice(1)} Skin • {getBudgetLabel(budgetLevel)}
          </p>
        </div>

        {/* Save Button */}
        <div className="mb-6 text-right">
          <button
            onClick={handleSaveRoutine}
            disabled={saving}
            className="btn-primary inline-flex items-center"
          >
            <FaSave className="mr-2" />
            {saving ? 'Saving...' : 'Save Routine'}
          </button>
        </div>

        {/* AM Routine */}
        {routine.amRoutine && (
          <div className="card mb-6">
            <h2 className="text-2xl font-semibold mb-4 flex items-center">
              <FaSun className="mr-2 text-yellow-500" />
              Morning Routine (AM)
            </h2>
            <div className="space-y-4">
              {routine.amRoutine.map((step, index) => (
                <div key={index} className="border-l-4 border-primary-500 pl-4 py-2">
                  <h3 className="font-semibold text-lg mb-1">{step.step}</h3>
                  {step.product && (
                    <p className="text-gray-700 mb-1">
                      <span className="font-medium">Product:</span> {step.product}
                    </p>
                  )}
                  {step.instructions && (
                    <p className="text-gray-600 text-sm">{step.instructions}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PM Routine */}
        {routine.pmRoutine && (
          <div className="card mb-6">
            <h2 className="text-2xl font-semibold mb-4 flex items-center">
              <FaMoon className="mr-2 text-indigo-500" />
              Evening Routine (PM)
            </h2>
            <div className="space-y-4">
              {routine.pmRoutine.map((step, index) => (
                <div key={index} className="border-l-4 border-primary-500 pl-4 py-2">
                  <h3 className="font-semibold text-lg mb-1">{step.step}</h3>
                  {step.product && (
                    <p className="text-gray-700 mb-1">
                      <span className="font-medium">Product:</span> {step.product}
                    </p>
                  )}
                  {step.instructions && (
                    <p className="text-gray-600 text-sm">{step.instructions}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Products Section */}
        {products.length > 0 && (
          <div className="card mb-6">
            <h2 className="text-2xl font-semibold mb-4">Recommended Products</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, index) => (
                <div key={index} className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                  <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                  {product.description && (
                    <p className="text-gray-600 text-sm mb-2">{product.description}</p>
                  )}
                  {product.ingredients && (
                    <p className="text-gray-500 text-xs mb-2">
                      <span className="font-medium">Ingredients:</span> {product.ingredients}
                    </p>
                  )}
                  {product.price && (
                    <p className="text-primary-600 font-semibold mb-2 flex items-center">
                      <FaRupeeSign className="mr-1" />
                      {product.price}
                    </p>
                  )}
                  {product.buyLink && (
                    <a
                      href={product.buyLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-sm py-1 px-4 inline-flex items-center"
                    >
                      <FaShoppingCart className="mr-1" />
                      Buy Now
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Home Remedies (Level 1) */}
        {budgetLevel === 'level1' && routine.homeRemedies && (
          <div className="card mb-6">
            <h2 className="text-2xl font-semibold mb-4">Home Remedies & DIY Solutions</h2>
            <div className="space-y-4">
              {Array.isArray(routine.homeRemedies) ? (
                routine.homeRemedies.map((remedy, index) => (
                  <div key={index} className="border-l-4 border-green-500 pl-4 py-2">
                    <h3 className="font-semibold mb-1">{remedy.title || `Remedy ${index + 1}`}</h3>
                    <p className="text-gray-700">{remedy.description || remedy}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-700">{routine.homeRemedies}</p>
              )}
            </div>
          </div>
        )}

        {/* Total Cost */}
        {routine.totalCost && (
          <div className="card bg-primary-50">
            <h3 className="text-xl font-semibold mb-2">Estimated Monthly Cost</h3>
            <p className="text-3xl font-bold text-primary-600 flex items-center">
              <FaRupeeSign className="mr-1" />
              {routine.totalCost}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recommendations;

