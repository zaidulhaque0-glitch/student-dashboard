import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid
} from "recharts";

function Reports() {

  // Line Chart Data
  const lineData = [
    { month: "Jan", students: 50 },
    { month: "Feb", students: 80 },
    { month: "Mar", students: 120 },
    { month: "Apr", students: 150 },
    { month: "May", students: 180 },
    { month: "Jun", students: 200 }
  ];

  // Bar Chart Data
  const barData = [
    { course: "BCA", students: 40 },
    { course: "B.Tech", students: 30 },
    { course: "MCA", students: 20 },
    { course: "BPT", students: 10 }
  ];

  // Pie Chart Data
  const pieData = [
    { name: "BCA", value: 40 },
    { name: "B.Tech", value: 30 },
    { name: "MCA", value: 20 },
    { name: "BPT", value: 10 }
  ];

  const COLORS = [
    "#3b82f6",
    "#22c55e",
    "#ef4444",
    "#a855f7"
  ];

  return (

    <div className="space-y-6">

      {/* Title */}

      <h1 className="text-2xl font-bold text-gray-700">
        Reports & Analytics
      </h1>


      {/* Line Chart */}

      <div className="bg-white p-6 rounded-xl shadow">

        <h2 className="text-lg font-bold mb-4">
          Student Growth
        </h2>

        <ResponsiveContainer width="100%" height={300}>

          <LineChart data={lineData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Line
              type="monotone"
              dataKey="students"
              stroke="#3b82f6"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>


      {/* Pie + Bar Grid */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


        {/* Pie Chart */}

        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-lg font-bold mb-4">
            Course Distribution
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <PieChart>

              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >

                {pieData.map((entry, index) => (

                  <Cell
                    key={`cell-${index}`}
                    fill={
                      COLORS[index % COLORS.length]
                    }
                  />

                ))}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>


        {/* Bar Chart */}

        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-lg font-bold mb-4">
            Students by Course
          </h2>

          <ResponsiveContainer width="100%" height={300}>

            <BarChart data={barData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="course" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Bar
                dataKey="students"
                fill="#3b82f6"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>

  );

}

export default Reports;