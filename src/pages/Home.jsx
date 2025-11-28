import { Link } from 'react-router-dom';
import { FaFlask, FaBook, FaShoppingBag, FaUserMd } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Personalized Skincare Recommendations
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Get expert, data-driven skincare advice tailored to your skin type and budget
            </p>
            <Link
              to="/quiz"
              className="inline-block bg-white text-primary-600 font-bold py-4 px-8 rounded-lg text-lg hover:bg-primary-50 transition-colors shadow-lg"
            >
              Start Your Skin Assessment
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Why Choose DermoAssist?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <FaFlask className="text-4xl text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Science-Based</h3>
              <p className="text-gray-600">
                All recommendations are backed by dermatological research and scientific evidence
              </p>
            </div>

            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <FaBook className="text-4xl text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Comprehensive Education</h3>
              <p className="text-gray-600">
                Learn about causes, solutions, habits, and dietary tips for your skin type
              </p>
            </div>

            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <FaShoppingBag className="text-4xl text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Budget-Friendly Options</h3>
              <p className="text-gray-600">
                Three tiers: Home Remedies, Budget Pro (₹999/month), and Premium (₹1999+/month)
              </p>
            </div>

            <div className="card text-center">
              <div className="flex justify-center mb-4">
                <FaUserMd className="text-4xl text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Personalized Routines</h3>
              <p className="text-gray-600">
                Get complete AM/PM skincare regimens tailored to your specific needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            How It Works
          </h2>
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Take the Skin Assessment</h3>
                <p className="text-gray-600">
                  Answer a few questions about your skin to determine your skin type (Oily, Dry, Normal, Combination, or Sensitive)
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Learn About Your Skin</h3>
                <p className="text-gray-600">
                  Get detailed information about your skin type, including causes, prevention tips, and dietary recommendations
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Choose Your Budget Level</h3>
                <p className="text-gray-600">
                  Select from Home Remedies, Budget Pro, or Premium options based on your budget
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                4
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Get Your Personalized Routine</h3>
                <p className="text-gray-600">
                  Receive a complete day-by-day skincare routine with product recommendations and usage instructions
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/quiz"
              className="btn-primary text-lg py-3 px-8"
            >
              Get Started Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

