import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import request from "../../util/request";

const AdminLogin = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  }, []);

  const [error, setError] = useState({});

 const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: value
  }));
};

  // validate email password
  const validateForm = () => {
    let newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }
    return newErrors;
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    setError(errors);
    if (Object.keys(errors).length > 0) return;

    try {
      const res = await request.post(
        "/login/admin", 
        formData,
        { withCredentials: true }
      );

      localStorage.setItem("token", res.data.token);
      setIsLoggedIn(true);
      toast.success("Admin Login successful");

      navigate("/dashboard");
    } catch (err) {
      if (err.response) {
        toast.error(err.response.data.error);
      } else {
        toast.error("Login failed");
      }
    }
  };

  return (
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-black p-6">
  <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20 transform transition-all hover:scale-105">
    
    <h1 className="text-3xl font-extrabold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
      Admin Login
    </h1>

    <form onSubmit={handleSubmit} className="space-y-5">
      
      <div>
        <label className="block text-sm font-medium text-gray-200 mb-1">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          className="w-full px-4 py-2 border border-white/30 rounded-lg bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
        {error.email && <p className="text-red-400 text-xs mt-1">{error.email}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-200 mb-1">
          Password
        </label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          className="w-full px-4 py-2 border border-white/30 rounded-lg bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
        {error.password && <p className="text-red-400 text-xs mt-1">{error.password}</p>}
      </div>

      <button
        type="submit"
        className="w-full py-2 px-4 rounded-lg bg-gradient-to-r from-red-500 to-blue-700 text-white font-semibold hover:from-blue-600 hover:to-blue-800 transition duration-300 shadow-md hover:shadow-lg transform hover:scale-[1.02]"
      >
        Login
      </button>
    </form>
  </div>
</div>

  );
};

export default AdminLogin;
