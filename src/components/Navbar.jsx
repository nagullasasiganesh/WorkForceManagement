import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { clearUser } from "../utils/auth";

const Navbar = () => {
  const { user, setUser } = useContext(UserContext);

  const handleLogout = () => {
    clearUser();
    setUser(null); // refresh Navbar instantly
    window.location.href = "/";
  };

  return (
    <nav className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto pr-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">WFM Portal</h1>

        <div className="flex items-center gap-6">
          {user ? (
            <>
              <div className="text-gray-700">
                <div className="font-semibold text-blue-700">
                  {user.name}
                </div>
                <div className="text-sm text-gray-500">
                  {user.role}
                </div>
              </div>
              <button onClick={handleLogout} className="px-3 py-1 border rounded text-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 hover:text-black">Login</Link>
              <Link to="/register"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
