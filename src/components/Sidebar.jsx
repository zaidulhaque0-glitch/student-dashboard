import { Link, useLocation } from "react-router-dom";

function Sidebar() {

  const location = useLocation();

  // Active link style
  const linkStyle = (path) =>
    `block px-4 py-2 rounded transition ${
      location.pathname === path
        ? "bg-gray-700 text-white"
        : "hover:bg-gray-700 text-white"
    }`;

  return (

    <div className="w-64 min-h-screen bg-gray-800 text-white">

      {/* Title */}

      <h2 className="text-xl font-bold p-5 border-b border-gray-700">
        Admin Panel
      </h2>


      {/* Menu */}

      <nav className="p-4 space-y-2">

        {/* Dashboard */}

        <Link
          to="/dashboard"
          className={linkStyle("/dashboard")}
        >
          Dashboard
        </Link>


        {/* Students */}

        <Link
          to="/dashboard/students"
          className={linkStyle("/dashboard/students")}
        >
          Students
        </Link>


        {/* Reports */}

        <Link
          to="/dashboard/reports"
          className={linkStyle("/dashboard/reports")}
        >
          Reports
        </Link>


        {/* Settings */}

        <Link
          to="/dashboard/settings"
          className={linkStyle("/dashboard/settings")}
        >
          Settings
        </Link>

      </nav>

    </div>

  );

}

export default Sidebar;