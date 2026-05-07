import BarChart from "../components/BarChart";

import {
  FaUsers,
  FaChalkboardTeacher,
  FaBook,
  FaPercentage
} from "react-icons/fa";

function Dashboard() {

  // Dynamic student count
  // (Later you can connect this with Students data)

  const totalStudents = 3;

  return (

    <div className="space-y-6">

      {/* Title */}

      <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
        Dashboard Overview
      </h1>


      {/* Cards Section */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">


        {/* Total Students */}

        <div className="bg-white p-5 rounded-xl shadow border border-gray-200 hover:shadow-lg transition border-l-4 border-indigo-500">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-gray-500 text-sm">
                Total Students
              </h2>

              <p className="text-3xl font-bold text-indigo-600 mt-2">
                {totalStudents}
              </p>

            </div>

            <FaUsers className="text-indigo-500 text-2xl" />

          </div>

        </div>



        {/* Teachers */}

        <div className="bg-white p-5 rounded-xl shadow border border-gray-200 hover:shadow-lg transition border-l-4 border-green-500">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-gray-500 text-sm">
                Total Teachers
              </h2>

              <p className="text-3xl font-bold text-green-600 mt-2">
                25
              </p>

            </div>

            <FaChalkboardTeacher className="text-green-500 text-2xl" />

          </div>

        </div>



        {/* Courses */}

        <div className="bg-white p-5 rounded-xl shadow border border-gray-200 hover:shadow-lg transition border-l-4 border-purple-500">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-gray-500 text-sm">
                Total Courses
              </h2>

              <p className="text-3xl font-bold text-purple-600 mt-2">
                12
              </p>

            </div>

            <FaBook className="text-purple-500 text-2xl" />

          </div>

        </div>



        {/* Attendance */}

        <div className="bg-white p-5 rounded-xl shadow border border-gray-200 hover:shadow-lg transition border-l-4 border-red-500">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-gray-500 text-sm">
                Attendance
              </h2>

              <p className="text-3xl font-bold text-red-600 mt-2">
                92%
              </p>

            </div>

            <FaPercentage className="text-red-500 text-2xl" />

          </div>

        </div>

      </div>



      {/* Chart Section */}

      <div className="bg-white p-6 rounded-xl shadow border border-gray-200">

        <h2 className="text-lg font-bold text-gray-700 mb-4">
          Student Performance Overview
        </h2>

        <BarChart />

      </div>


    </div>

  );

}

export default Dashboard;