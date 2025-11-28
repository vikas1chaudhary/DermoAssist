import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUserConsultations, getUserRoutine } from '../../services/firestoreService';
import { FaUser, FaHistory, FaBook, FaCalendarAlt } from 'react-icons/fa';

const Dashboard = ({ user }) => {
  const navigate = useNavigate();
  const [consultations, setConsultations] = useState([]);
  const [savedRoutine, setSavedRoutine] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;

      setLoading(true);
      
      // Fetch consultations
      const consultationsResult = await getUserConsultations(user.uid);
      if (consultationsResult.success) {
        setConsultations(consultationsResult.data);
      }

      // Fetch saved routine
      const routineResult = await getUserRoutine(user.uid);
      if (routineResult.success) {
        setSavedRoutine(routineResult.data);
      }

      setLoading(false);
    };

    fetchData();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user?.email}</p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Link
            to="/quiz"
            className="card hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="flex items-center">
              <div className="bg-primary-100 p-4 rounded-lg mr-4">
                <FaBook className="text-2xl text-primary-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1">Take Skin Assessment</h3>
                <p className="text-gray-600">Get personalized skincare recommendations</p>
              </div>
            </div>
          </Link>

          {savedRoutine && (
            <Link
              to={`/recommendations/${savedRoutine.skinType}/${savedRoutine.budgetLevel}`}
              className="card hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex items-center">
                <div className="bg-green-100 p-4 rounded-lg mr-4">
                  <FaUser className="text-2xl text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">View Saved Routine</h3>
                  <p className="text-gray-600">
                    {savedRoutine.skinType} • {savedRoutine.budgetLevel}
                  </p>
                </div>
              </div>
            </Link>
          )}
        </div>

        {/* Saved Routine */}
        {savedRoutine && (
          <div className="card mb-8">
            <h2 className="text-2xl font-semibold mb-4 flex items-center">
              <FaBook className="mr-2 text-primary-600" />
              Your Saved Routine
            </h2>
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Skin Type</p>
                  <p className="font-semibold text-lg capitalize">{savedRoutine.skinType}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Budget Level</p>
                  <p className="font-semibold text-lg capitalize">{savedRoutine.budgetLevel}</p>
                </div>
                {savedRoutine.savedAt && (
                  <div>
                    <p className="text-sm text-gray-600">Saved On</p>
                    <p className="font-semibold text-lg">
                      {new Date(savedRoutine.savedAt).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>
            </div>
            <Link
              to={`/recommendations/${savedRoutine.skinType}/${savedRoutine.budgetLevel}`}
              className="btn-primary inline-block"
            >
              View Full Routine
            </Link>
          </div>
        )}

        {/* Consultation History */}
        <div className="card">
          <h2 className="text-2xl font-semibold mb-4 flex items-center">
            <FaHistory className="mr-2 text-primary-600" />
            Consultation History
          </h2>
          {consultations.length === 0 ? (
            <div className="text-center py-8">
              <FaCalendarAlt className="text-4xl text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No consultations yet</p>
              <Link to="/quiz" className="btn-primary">
                Take Your First Assessment
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {consultations.map((consultation) => (
                <div
                  key={consultation.id}
                  className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg capitalize mb-1">
                        {consultation.skinType} Skin
                      </h3>
                      <p className="text-gray-600 text-sm capitalize">
                        Budget: {consultation.budgetLevel}
                      </p>
                      {consultation.createdAt && (
                        <p className="text-gray-500 text-xs mt-2">
                          {new Date(consultation.createdAt).toLocaleString()}
                        </p>
                      )}
                    </div>
                    <Link
                      to={`/recommendations/${consultation.skinType}/${consultation.budgetLevel}`}
                      className="btn-primary text-sm"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

