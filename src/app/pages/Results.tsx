import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { motion } from "motion/react";
import { TrendingUp, AlertCircle, CheckCircle } from "lucide-react";

// Mock data - will be replaced with real data from Supabase
const housingQualityData = [
  { name: "Excellent", value: 12, color: "#10B981" },
  { name: "Good", value: 34, color: "#84CC16" },
  { name: "Fair", value: 45, color: "#F59E0B" },
  { name: "Poor", value: 28, color: "#F97316" },
  { name: "Bad", value: 15, color: "#EF4444" },
];

const safetyData = [
  { name: "Excellent", value: 18, color: "#10B981" },
  { name: "Good", value: 42, color: "#84CC16" },
  { name: "Fair", value: 38, color: "#F59E0B" },
  { name: "Poor", value: 24, color: "#F97316" },
  { name: "Bad", value: 12, color: "#EF4444" },
];

const communityServicesData = [
  { name: "Excellent", value: 15, color: "#10B981" },
  { name: "Good", value: 38, color: "#84CC16" },
  { name: "Fair", value: 42, color: "#F59E0B" },
  { name: "Poor", value: 25, color: "#F97316" },
  { name: "Bad", value: 14, color: "#EF4444" },
];

const financialAccessData = [
  { name: "Excellent", value: 10, color: "#10B981" },
  { name: "Good", value: 28, color: "#84CC16" },
  { name: "Fair", value: 48, color: "#F59E0B" },
  { name: "Poor", value: 32, color: "#F97316" },
  { name: "Bad", value: 16, color: "#EF4444" },
];

const issuesData = [
  { name: "Housing", value: 68 },
  { name: "Safety", value: 52 },
  { name: "Financial", value: 45 },
  { name: "Transport", value: 38 },
  { name: "Green spaces", value: 29 },
  { name: "Healthcare", value: 41 },
];

const priorityData = [
  { name: "Housing quality", value: 42, color: "#F4B41A" },
  { name: "Safety measures", value: 28, color: "#E09F15" },
  { name: "Financial inclusion", value: 18, color: "#C88A10" },
  { name: "Community facilities", value: 22, color: "#B0750C" },
  { name: "Other", value: 8, color: "#986008" },
];

export default function Results() {
  const totalResponses = 134; // Mock data

  return (
    <div className="px-6 py-8 pb-24" style={{ backgroundColor: '#FFF8E7' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-6"
      >
        <div className="inline-block px-5 py-3 rounded-full mb-4 shadow-sm" style={{ backgroundColor: '#F4B41A' }}>
          <h1 style={{ color: 'white' }}>Survey Results</h1>
        </div>
        <p className="leading-relaxed opacity-90 text-lg" style={{ color: '#5C3D2E' }}>
          Community feedback analysis and insights from {totalResponses} responses.
        </p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="p-5 rounded-xl shadow-sm text-center"
          style={{ backgroundColor: 'white' }}
        >
          <TrendingUp size={32} className="mx-auto mb-2" style={{ color: '#F4B41A' }} />
          <div className="text-3xl mb-1" style={{ color: '#F4B41A' }}>
            {totalResponses}
          </div>
          <div className="text-sm opacity-70" style={{ color: '#5C3D2E' }}>
            Total Responses
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="p-5 rounded-xl shadow-sm text-center"
          style={{ backgroundColor: 'white' }}
        >
          <AlertCircle size={32} className="mx-auto mb-2" style={{ color: '#F4B41A' }} />
          <div className="text-3xl mb-1" style={{ color: '#F4B41A' }}>
            6
          </div>
          <div className="text-sm opacity-70" style={{ color: '#5C3D2E' }}>
            Key Issues
          </div>
        </motion.div>
      </div>

      {/* Housing Quality Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="p-6 rounded-xl shadow-sm mb-6"
        style={{ backgroundColor: 'white' }}
      >
        <h2 className="mb-4 flex items-center gap-2" style={{ color: '#5C3D2E' }}>
          🏠 Housing Quality Ratings
        </h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={housingQualityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#5C3D2E' }} angle={-20} textAnchor="end" height={60} />
            <YAxis tick={{ fontSize: 12, fill: '#5C3D2E' }} />
            <Tooltip contentStyle={{ backgroundColor: '#FFF8E7', border: '2px solid #F4B41A', borderRadius: '8px' }} />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {housingQualityData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Safety Perception Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="p-6 rounded-xl shadow-sm mb-6"
        style={{ backgroundColor: 'white' }}
      >
        <h2 className="mb-4 flex items-center gap-2" style={{ color: '#5C3D2E' }}>
          🛡️ Safety Perception
        </h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={safetyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#5C3D2E' }} angle={-20} textAnchor="end" height={60} />
            <YAxis tick={{ fontSize: 12, fill: '#5C3D2E' }} />
            <Tooltip contentStyle={{ backgroundColor: '#FFF8E7', border: '2px solid #F4B41A', borderRadius: '8px' }} />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {safetyData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Community Services Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="p-6 rounded-xl shadow-sm mb-6"
        style={{ backgroundColor: 'white' }}
      >
        <h2 className="mb-4 flex items-center gap-2" style={{ color: '#5C3D2E' }}>
          📍 Community Services Access
        </h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={communityServicesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#5C3D2E' }} angle={-20} textAnchor="end" height={60} />
            <YAxis tick={{ fontSize: 12, fill: '#5C3D2E' }} />
            <Tooltip contentStyle={{ backgroundColor: '#FFF8E7', border: '2px solid #F4B41A', borderRadius: '8px' }} />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {communityServicesData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Financial Access Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="p-6 rounded-xl shadow-sm mb-6"
        style={{ backgroundColor: 'white' }}
      >
        <h2 className="mb-4 flex items-center gap-2" style={{ color: '#5C3D2E' }}>
          💰 Financial Services Accessibility
        </h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={financialAccessData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#5C3D2E' }} angle={-20} textAnchor="end" height={60} />
            <YAxis tick={{ fontSize: 12, fill: '#5C3D2E' }} />
            <Tooltip contentStyle={{ backgroundColor: '#FFF8E7', border: '2px solid #F4B41A', borderRadius: '8px' }} />
            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
              {financialAccessData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Main Issues Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="p-6 rounded-xl shadow-sm mb-6"
        style={{ backgroundColor: 'white' }}
      >
        <h2 className="mb-4 flex items-center gap-2" style={{ color: '#5C3D2E' }}>
          📊 Main Community Issues
        </h2>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={issuesData} margin={{ top: 10, right: 20, left: 0, bottom: 40 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis
              dataKey="name"
              type="category"
              tick={{ fontSize: 12, fill: '#5C3D2E' }}
              interval={0}
              angle={-25}
              textAnchor="end"
              height={70}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#5C3D2E' }}
              domain={[0, 'dataMax + 10']}
              allowDecimals={false}
            />
            <Tooltip contentStyle={{ backgroundColor: '#FFF8E7', border: '2px solid #F4B41A', borderRadius: '8px' }} />
            <Bar dataKey="value" fill="#C88A10" radius={[8, 8, 0, 0]} barSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Priority Pie Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="p-6 rounded-xl shadow-sm mb-6"
        style={{ backgroundColor: 'white' }}
      >
        <h2 className="mb-4 flex items-center gap-2" style={{ color: '#5C3D2E' }}>
          🎯 Top Priority Areas
        </h2>
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={priorityData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
              outerRadius={90}
              fill="#8884d8"
              dataKey="value"
            >
              {priorityData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: '#FFF8E7', border: '2px solid #F4B41A', borderRadius: '8px' }} />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
          </PieChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Key Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="p-6 rounded-xl shadow-sm"
        style={{ backgroundColor: 'white' }}
      >
        <h2 className="mb-5" style={{ color: '#5C3D2E' }}>Key Insights</h2>
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="p-5 rounded-lg"
            style={{ backgroundColor: '#FFF8E7', borderLeft: '4px solid #10B981' }}
          >
            <h3 className="mb-2 flex items-center gap-2" style={{ color: '#5C3D2E' }}>
              <CheckCircle size={20} style={{ color: '#10B981' }} />
              Housing Priority
            </h3>
            <p className="text-sm opacity-80" style={{ color: '#5C3D2E' }}>
              Housing quality emerges as the top concern, with 54% of residents rating it as fair, poor, or bad. Immediate intervention is recommended.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="p-5 rounded-lg"
            style={{ backgroundColor: '#FFF8E7', borderLeft: '4px solid #F97316' }}
          >
            <h3 className="mb-2 flex items-center gap-2" style={{ color: '#5C3D2E' }}>
              <AlertCircle size={20} style={{ color: '#F97316' }} />
              Safety Concerns
            </h3>
            <p className="text-sm opacity-80" style={{ color: '#5C3D2E' }}>
              27% of residents feel poor or bad about neighborhood safety, indicating a need for safety interventions and community policing programs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="p-5 rounded-lg"
            style={{ backgroundColor: '#FFF8E7', borderLeft: '4px solid #F4B41A' }}
          >
            <h3 className="mb-2 flex items-center gap-2" style={{ color: '#5C3D2E' }}>
              <TrendingUp size={20} style={{ color: '#F4B41A' }} />
              Data-Driven Decisions
            </h3>
            <p className="text-sm opacity-80" style={{ color: '#5C3D2E' }}>
              This data will support municipal departments in prioritizing resources and policy interventions for Arbourthorne. Spatial analysis can further identify high-need areas.
            </p>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 p-5 rounded-xl shadow-sm"
        style={{ backgroundColor: 'white', borderLeft: '4px solid #F4B41A' }}
      >
        <p className="text-sm" style={{ color: '#5C3D2E' }}>
          <strong style={{ color: '#F4B41A' }}>Note:</strong> Currently displaying mock data for demonstration. Connect Supabase in the Make settings to display real-time survey results and enable data persistence.
        </p>
      </motion.div>
    </div>
  );
}
