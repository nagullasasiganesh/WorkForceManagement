// src/pages/Register.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Register = () => {
  const [role, setRole] = useState("Employee");
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!id || !password) {
      setError("Please provide both ID and password");
      return;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/account/register`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            des: role, // backend expects 'des' as role in Account entity
            id: Number(id),
            password: password
          })
        }
      );

      // backend might return text or json
      let payload;
      try {
        payload = await res.clone().json();
      } catch {
        payload = await res.clone().text();
      }

      if (!res.ok) {
        setError(typeof payload === "string" ? payload : payload?.message || "Registration failed");
        return;
      }

      setSuccess(typeof payload === "string" ? payload : (payload?.message || "Registered successfully"));
    } catch (err) {
      setError("Cannot connect to server");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <Link to="/" className="text-blue-600 hover:underline">← Back</Link>

        <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">Register</h2>

        {error && <p className="text-red-600 text-center mb-4">{error}</p>}
        {success && <p className="text-green-600 text-center mb-4">{success}</p>}

        <form className="space-y-5" onSubmit={handleRegister}>
          <div>
            <label className="block text-gray-700 mb-1">Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-4 py-2 border rounded-lg">
              <option>Employee</option>
              <option>Manager</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 mb-1">ID (from email)</label>
            <input type="text" placeholder="Enter your ID" value={id} onChange={(e) => setId(e.target.value)} className="w-full px-4 py-2 border rounded-lg" />
            <p className="text-sm text-gray-500 mt-1">Use ID sent by HR via email.</p>
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Password</label>
            <input type="password" placeholder="Choose a password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-2 border rounded-lg" />
          </div>

          <button type="submit" className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">Create account</button>
        </form>
      </div>
    </div>
  );
};

export default Register;
