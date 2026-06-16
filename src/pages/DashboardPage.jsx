import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Link } from "react-router-dom";
import StatsCard from "../components/StatsCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import { api } from "../services/api";

function DashboardPage() {
  // State for data and loading
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // State for search and filters
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSeverity, setFilterSeverity] = useState("All");

  const mapCenter = [25.1993, 85.5175];

  // Fetch data on component mount
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await api.getReports();
        setReports(response.data);
      } catch (error) {
        console.error("Failed to fetch reports", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchReports();
  }, []);

  // Filter Engine
  const filteredReports = reports.filter((report) => {
    const matchesSearch = report.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          report.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = filterSeverity === "All" || report.severity === filterSeverity;
    return matchesSearch && matchesSeverity;
  });

  // Render loading state
  if (isLoading) {
    return (
      <div className="flex flex-col justify-center items-center h-[70vh]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600 border-solid"></div>
        <p className="mt-4 text-xl font-semibold text-gray-600">Connecting to Server...</p>
      </div>
    );
  }

  // Render main dashboard
  return (
    <div className="max-w-6xl mx-auto p-6 mt-6">
      
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-3xl font-bold text-gray-800">System Dashboard</h2>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <FilterBar filterSeverity={filterSeverity} setFilterSeverity={setFilterSeverity} />
          <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg font-semibold flex items-center justify-center whitespace-nowrap">
            Showing: {filteredReports.length}
          </div>
        </div>
      </div>

      {/* Top Section: Map and Recent Reports Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: The Map */}
        <div className="lg:col-span-2 bg-white p-4 rounded-lg shadow-md border border-gray-200">
          <h3 className="font-semibold text-lg mb-4">Damage Heatmap</h3>
          <div className="h-[400px] w-full rounded overflow-hidden z-0">
            <MapContainer center={mapCenter} zoom={14} scrollWheelZoom={true} className="h-full w-full">
              <TileLayer
                attribution='&copy; OpenStreetMap'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              
              {filteredReports.map((report) => (
                <Marker key={report.id} position={[report.lat, report.lng]}>
                  <Popup>
                    <strong className="block text-lg">{report.type}</strong>
                    <span className="text-red-600">Severity: {report.severity}</span><br />
                    <span className="text-gray-500 text-sm">ID: {report.id}</span>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>

        {/* Right Column: Recent Reports List */}
        <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200 flex flex-col h-[400px] lg:h-auto">
          <h3 className="font-semibold text-lg mb-4">Recent Submissions</h3>
          <div className="overflow-y-auto grow pr-2 space-y-3">
            
            {filteredReports.length > 0 ? (
              filteredReports.map((report) => (
                <div key={report.id} className="border border-gray-100 bg-gray-50 p-3 rounded hover:bg-gray-100 transition-colors">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold text-blue-900">{report.id}</span>
                    <span className={`text-xs px-2 py-1 rounded font-bold ${
                      report.severity === 'High' ? 'bg-red-200 text-red-800' : 
                      report.severity === 'Medium' ? 'bg-yellow-200 text-yellow-800' : 
                      'bg-green-200 text-green-800'
                    }`}>
                      {report.severity}
                    </span>
                  </div>
                  <p className="text-gray-700 font-medium">{report.type}</p>
                  <p className="text-gray-500 text-sm mt-2">📍 {report.lat.toFixed(4)}, {report.lng.toFixed(4)}</p>
                  
                  <div className="mt-3 text-right border-t border-gray-200 pt-2">
                    <Link to={`/report/${report.id}`} className="text-blue-600 font-semibold text-sm hover:underline">
                      View Full Report →
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center mt-10">No reports match your filters.</p>
            )}

          </div>
        </div>

      </div>

      {/* Bottom Section: Analytics Overview */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Analytics Overview</h2>
        <StatsCard />
      </div>

    </div>
  );
}

export default DashboardPage;