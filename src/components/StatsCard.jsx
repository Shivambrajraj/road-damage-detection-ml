import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  LineChart, Line
} from "recharts";

// --- Fake Analytics Data ---
const typeData = [
  { name: "Pothole", value: 65 },
  { name: "Road Crack", value: 35 },
];

const severityData = [
  { name: "High", count: 20 },
  { name: "Medium", count: 45 },
  { name: "Low", count: 35 },
];

const trendData = [
  { date: "Jun 10", reports: 5 },
  { date: "Jun 11", reports: 8 },
  { date: "Jun 12", reports: 12 },
  { date: "Jun 13", reports: 7 },
  { date: "Jun 14", reports: 15 },
  { date: "Jun 15", reports: 25 },
];

// Colors for the Pie Chart slices
const COLORS = ["#ef4444", "#3b82f6"]; // Red for Potholes, Blue for Cracks

function StatsCard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      
      {/* Chart 1: Pie Chart (Damage Types) */}
      <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
        <h3 className="font-semibold text-center mb-4">Damage Types</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={typeData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {typeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Bar Chart (Severity Levels) */}
      <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
        <h3 className="font-semibold text-center mb-4">Severity Breakdown</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={severityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              {/* Using a nice yellow/orange color for the bars */}
              <Bar dataKey="count" fill="#eab308" radius={[4, 4, 0, 0]} /> 
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 3: Line Chart (Submission Trends) */}
      <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
        <h3 className="font-semibold text-center mb-4">Reports Over Time</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="reports" stroke="#10b981" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}

export default StatsCard;