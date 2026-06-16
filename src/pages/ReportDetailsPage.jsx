import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

// We copy our dummy data here just so the page has something to load.
// Later, this will be replaced by an Axios fetch call!
const dummyDatabase = [
  { id: "REP-001", type: "Pothole", severity: "High", lat: 25.1990, lng: 85.5170, date: "2026-06-15", desc: "Massive crater in the middle lane." },
  { id: "REP-002", type: "Road Crack", severity: "Medium", lat: 25.2015, lng: 85.5150, date: "2026-06-14", desc: "Long spiderweb crack forming." },
  { id: "REP-003", type: "Pothole", severity: "Low", lat: 25.1950, lng: 85.5200, date: "2026-06-13", desc: "Small dip near the sidewalk." },
];

function ReportDetailsPage() {
  const { id } = useParams(); // MAGIC HOOK: This pulls "REP-001" directly out of the web address!
  const navigate = useNavigate();
  const [report, setReport] = useState(null);

  useEffect(() => {
    // Search our database for the specific report that matches the URL ID
    const foundReport = dummyDatabase.find((r) => r.id === id);
    setReport(foundReport);
  }, [id]);

  // If the user types a random ID that doesn't exist, show an error
  if (!report) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold text-red-600">Report Not Found</h2>
        <button onClick={() => navigate(-1)} className="mt-4 text-blue-600 underline">Go Back</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 mt-6">
      
      {/* Custom Browser Back Button */}
      <button 
        onClick={() => navigate(-1)} 
        className="mb-6 text-gray-600 hover:text-blue-600 font-semibold flex items-center gap-2 transition-colors"
      >
        ← Back to Dashboard
      </button>

      <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
        <div className="flex justify-between items-start mb-6 border-b pb-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">{report.type}</h2>
            <p className="text-gray-500 mt-1">Report ID: {report.id}</p>
          </div>
          <span className={`px-4 py-2 rounded-lg font-bold text-lg ${
            report.severity === 'High' ? 'bg-red-200 text-red-800' : 
            report.severity === 'Medium' ? 'bg-yellow-200 text-yellow-800' : 
            'bg-green-200 text-green-800'
          }`}>
            Severity: {report.severity}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column: Image Placeholder */}
          <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center border-2 border-dashed border-gray-300">
            <span className="text-gray-400">📷 Uploaded Image Appears Here</span>
          </div>

          {/* Right Column: Details */}
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-gray-700 uppercase text-sm tracking-wider">Date Logged</h4>
              <p className="text-lg text-gray-900">{report.date}</p>
            </div>
            
            <div>
              <h4 className="font-bold text-gray-700 uppercase text-sm tracking-wider">Location (GPS)</h4>
              <p className="text-lg text-blue-600 font-mono">
                {report.lat.toFixed(4)}, {report.lng.toFixed(4)}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-gray-700 uppercase text-sm tracking-wider">Inspector Notes</h4>
              <p className="text-lg text-gray-900 bg-gray-50 p-3 rounded border border-gray-100">
                "{report.desc}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportDetailsPage;
