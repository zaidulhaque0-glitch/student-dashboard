import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const handleLogout = () => {

    navigate("/");

  };

  return (

    <div className="bg-white shadow p-4 flex justify-between items-center">

      <h1 className="text-xl font-bold text-gray-700">
        Student Dashboard
      </h1>

      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        Logout
      </button>

    </div>

  );

}

export default Navbar;