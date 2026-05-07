import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

function DashboardLayout() {

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">

        <Navbar />

        <div className="p-6">

          <Outlet />

        </div>


        {/* Footer */}

        <footer className="text-center text-sm text-gray-500 py-4">

          © 2026 Student Dashboard | Developed by Zaidul Haque

        </footer>

      </div>

    </div>

  );

}

export default DashboardLayout;