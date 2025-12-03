import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { saveUser } from "../utils/auth";
import { UserContext } from "../context/UserContext";

const Login = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!employeeId || !password) {
      setError("Please fill all the fields");
      return;
    }

    setError("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/account/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: Number(employeeId),
            password: password,
          }),
        }
      );

      // SAFELY read backend JSON or plain text
      let text = await response.text();
      let data;

      try {
        data = JSON.parse(text); // valid JSON
      } catch {
        data = { message: text }; // fallback for plain text
      }

      if (!response.ok) {
        setError(data.message || "Invalid credentials");
        return;
      }

      // ---------------------------------------
      // Save logged-in user
      // ---------------------------------------
      const loggedUser = {
        id: data.id,
        name: data.name,
        role: data.des,
      };

      saveUser(loggedUser);
      setUser(loggedUser); // navbar updates instantly

      // ---------------------------------------
      // Redirect based on role
      // ---------------------------------------
      const role = data.des.toLowerCase();

      if (role === "hr") navigate("/hr-dashboard");
      else if (role === "manager") navigate("/manager-dashboard");
      else navigate("/employee-dashboard");
    } catch (error) {
      setError("Cannot connect to server");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <Link to="/" className="text-blue-600 hover:underline">
          ← Back
        </Link>

        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">
          Login
        </h2>

        {error && <p className="text-red-600 text-center mb-4">{error}</p>}

        <form className="space-y-5" onSubmit={handleLogin}>
          {/* Employee ID */}
          <div>
            <label className="block text-gray-700 mb-1">Employee ID</label>
            <input
              type="text"
              placeholder="Enter your ID"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg outline-none border-gray-300 focus:ring-blue-500 focus:ring-2"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input
                type={passwordVisible ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg outline-none border-gray-300 focus:ring-blue-500 focus:ring-2"
              />
              <span
                onClick={() => setPasswordVisible(!passwordVisible)}
                className="absolute right-3 top-2.5 cursor-pointer text-gray-600"
              >
                {passwordVisible ? "🙈" : "👁️"}
              </span>
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
