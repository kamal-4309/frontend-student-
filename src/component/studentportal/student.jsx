import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import request from "../../util/request"


const Student = () => {
const [formData, setFormData] = useState({
  email: '',
  password: ''
});


const navigate = useNavigate();

const [error,setError] = useState({})


const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value
  }));
};


const handleSubmit = async (e) => {
  e.preventDefault();
  const errors = validateForm();
  setError(errors);
  if (Object.keys(errors).length > 0) return;

  try {
    const res = await request.post("/studentportal", formData);

    localStorage.setItem("token", res.data.token);
 
    toast.success("Student login successful");
    navigate("/StudentDetails");
  }
   catch (err) { 
    if (err.response) {
      toast.error(err.response.data.error);
    } 
  else {
      toast.error("Login failed");
    }
  }
};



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

  return (

<div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
  <div className="relative bg-black/40 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-full max-w-md border-x border-transparent 
    [border-image:linear-gradient(transparent,#42ff1c,transparent)_1]">

    <h1 className="text-3xl font-bold text-center mb-10 bg-gradient-to-b from-gray-300 to-gray-600 bg-clip-text text-transparent tracking-[0.5rem] uppercase">
      Login
    </h1>

    <form onSubmit={handleSubmit} className="space-y-8">

      <div className="relative">
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
             placeholder="Email"
          className="peer w-full border-b border-gray-400/60 bg-transparent px-2 pt-4 pb-2 text-gray-100 placeholder-transparent focus:outline-none focus:border-[#42ff1c]"/>
        
        <label className="absolute left-2 top-2 text-gray-400 text-sm transition-all 
          peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 
          peer-focus:top-1 peer-focus:text-xs peer-focus:text-[#42ff1c]">
          Email
        </label>
        {error.email && (
          <p className="text-red-400 text-sm mt-1">{error.email}</p>
        )}
      </div>

      <div className="relative">
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
            placeholder="Password"
          className="peer w-full border-b border-gray-400/60 bg-transparent px-2 pt-4 pb-2 text-gray-100 placeholder-transparent focus:outline-none focus:border-[#42ff1c]"/>
        
        <label className="absolute left-2 top-2 text-gray-400 text-sm transition-all 
          peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 
          peer-focus:top-1 peer-focus:text-xs peer-focus:text-[#42ff1c]">
          Password
        </label>
        {error.password && (
          <p className="text-red-400 text-sm mt-1">{error.password}</p>
        )}
      </div>

      <button
        type="submit"
        className="relative inline-block w-full py-3 px-6 font-semibold uppercase tracking-wider text-[#42ff1c] border border-[#42ff1c]/40 rounded-md overflow-hidden group">
        <span className="absolute inset-0 w-0 bg-[#42ff1c] transition-all duration-300 ease-out group-hover:w-full"></span>
        <span className="relative group-hover:text-black">Login</span>
      </button>
    </form>
  </div>
</div>

  )
}

export default Student