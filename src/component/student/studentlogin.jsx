import React, { useState,useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import request from "../../util/request";

const Login = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();   

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

useEffect(() => {
  localStorage.removeItem("token");
  setIsLoggedIn(false);
}, []);

  const [error, setError] = useState({})

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: value
  }));
};


  // validate email pasword
  const validateForm = () => {
    let newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(formData.email)) {
      newErrors.email = "Invalid email format"
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (!(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/).test(formData.password)) {
      newErrors.password = "Password should be at least 8 letters include uppercase, lowercase, number, and special character";
    }
    return newErrors;
  };

  // submt
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    setError(errors);
    if (Object.keys(errors).length > 0) 
      return;

    try {
      const res = await request.post("/login/student", formData,
        { withCredentials: true }
      )
    localStorage.setItem("token", res.data.token);
    setIsLoggedIn(true);
    toast.success("Login successful ");
    navigate("/admissionform");
    } 
    catch (err) {
      if (err.response) {
        toast.error(err.response.data.error); 
      } else {
        toast.error("login failed");
      }
    }
  };

  return (
<div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
  <div className="relative bg-black/40 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-full max-w-md border-x border-transparent 
    [border-image:linear-gradient(transparent,#ffe0a6,transparent)_1]">

    <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-b from-gray-300 to-gray-600 bg-clip-text text-transparent tracking-[0.5rem] uppercase">
      Login
    </h1>

    <form onSubmit={handleSubmit} className="space-y-6">

      <div className="group">
        <label className="block text-sm font-medium text-gray-200 mb-1">
          Email:
        </label>
        <div className="flex items-center border-b border-transparent 
          [border-image:radial-gradient(circle,rgba(255,255,255,0.45)_0%,transparent_100%)_1] 
          bg-[radial-gradient(47.3%_73.08%_at_50%_94.23%,rgba(255,255,255,0.1)_5%,transparent_100%)]
          group-focus-within:[border-image:radial-gradient(circle,#ffe0a6_0%,transparent_100%)_1]
          group-focus-within:bg-[radial-gradient(47.3%_73.08%_at_50%_94.23%,rgba(255,224,166,0.1)_5%,transparent_100%)] transition">
          
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full bg-transparent px-3 py-2 text-gray-100 placeholder-gray-400 focus:outline-none focus:text-[#ffe0a6]"
          />
        </div>
        {error.email && (
          <p className="text-red-400 text-sm mt-1">{error.email}</p>
        )}
      </div>

      <div className="group">
        <label className="block text-sm font-medium text-gray-200 mb-1">
          Password:
        </label>
        <div className="flex items-center border-b border-transparent 
          [border-image:radial-gradient(circle,rgba(255,255,255,0.45)_0%,transparent_100%)_1] 
          bg-[radial-gradient(47.3%_73.08%_at_50%_94.23%,rgba(255,255,255,0.1)_5%,transparent_100%)]
          group-focus-within:[border-image:radial-gradient(circle,#ffe0a6_0%,transparent_100%)_1]
          group-focus-within:bg-[radial-gradient(47.3%_73.08%_at_50%_94.23%,rgba(255,224,166,0.1)_5%,transparent_100%)] transition">
          
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="w-full bg-transparent px-3 py-2 text-gray-100 placeholder-gray-400 focus:outline-none focus:text-[#ffe0a6]"
          />
        </div>
        {error.password && (
          <p className="text-red-400 text-sm mt-1">{error.password}</p>
        )}
      </div>


        <a href="/signup" className="text-[#ffe0a6] hover:underline font-medium" >
           Don’t have an account?Sign up
        </a>
    

      <button
        type="submit"
        className="w-full relative py-3 px-4 rounded-md border-x border-transparent 
        [border-image:linear-gradient(transparent,#ffe0a6,transparent)_1]
        bg-[radial-gradient(100%_45%_at_100%_50%,rgba(255,224,166,0.084)_0%,transparent_100%),radial-gradient(100%_45%_at_0%_50%,rgba(255,224,166,0.084)_0%,transparent_100%)]
        text-[#ffe0a6] font-semibold transition-all duration-200 hover:animate-pulse" >
 Login
      </button>
    </form>
  </div>
</div>



  );
};

export default Login;
