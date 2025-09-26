import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";



const Signup = () => {

    const [formData, setFormData] = useState({
      name: '',
      username: '',
      email: '',
      phone: '',
      password: ''
    })
const navigate = useNavigate()
const [errors, setErrors] = useState({})


useEffect(() => {
    localStorage.removeItem("token");  
  }, []);


const handleChange = (e)=>{
  const {name,value} = e.target
  setFormData((prev)=>({...prev,[name]:value}))
}

const handlesubmit = async(e) =>{
        e.preventDefault()
        const errors = validataform() //  valid
        setErrors(errors);

        
          if (Object.keys(errors).length > 0) {
          return; // stop  validation fails
         }

        try{
          console.log("Submitting signup data:", formData);

            const res = await axios.post("http://localhost:5000/signup", formData, {
    withCredentials: true,
});
toast.success("Signup successful ")
      navigate("/login/student")
            console.log(res.data)
        }
        catch(err){    
      if (err.response) {
              toast.error(err.response.data.error)
            } else {
              toast.error("login failed")
            }
        }
    }

    
    const validataform = ()=>{
    let newErrors = {};

    if(formData.username == ""){
      newErrors.username = "please enter a name"
    }
    else if(!(/^[A-Za-z ]+$/).test(formData.username)){
      newErrors.username = "name should be character"
    }

    if(formData.email==""){
    newErrors.email = "please enter email"
    }
  else if (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(formData.email)){
     newErrors.email = "Invalid email "
  }

   if(formData.phone == ""){
    newErrors.phone = "please enter phone number"
   }
   else if (!(/^[0-9]{10}$/).test(formData.phone)){
    newErrors.phone = "phone number should be 10 digit"
   }

   if(formData.password == ""){
    newErrors.password ="enter the password"
   } 
   else if(!(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/).test(formData.password)){
    newErrors.password = "password should be at least 8 characters long and include uppercase, lowercase, number, and special character"
   }    
   return newErrors;
  }


    return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-indigo-900 to-black p-4">
  <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20">
    <h1 className="text-3xl font-bold text-center mb-6 text-white tracking-wide">
      Signup
    </h1>

    <form onSubmit={handlesubmit} className="space-y-5">


      <div>

        
        <label className="block text-sm font-medium text-gray-200 mb-1">      
          Name:
        </label>
        <input 
          type="text" 
          name="name" 
          value={formData.name} 
          onChange={handleChange}
          className="w-full px-4 py-2 border border-white/20 rounded-md bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
        />
        {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
      </div>
      




      <div>
        <label className="block text-sm font-medium text-gray-200 mb-1">      
          Username:
        </label>
        <input 
          type="text" 
          name="username" 
          value={formData.username} 
          onChange={handleChange}
          className="w-full px-4 py-2 border border-white/20 rounded-md bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
        />
        {errors.username && <p className="text-red-400 text-sm mt-1">{errors.username}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-200 mb-1">           
          Email:
        </label>
        <input 
          type="email" 
          name="email" 
          value={formData.email} 
          onChange={handleChange}
          className="w-full px-4 py-2 border border-white/20 rounded-md bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
        />
        {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-200 mb-1">            
          Phone No:
        </label>
        <input 
          type="text" 
          name="phone" 
          value={formData.phone} 
          onChange={handleChange}
          className="w-full px-4 py-2 border border-white/20 rounded-md bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
        />
        {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-200 mb-1">          
          Password:
        </label>
        <input 
          type="password" 
          name="password" 
          value={formData.password} 
          onChange={handleChange}
          className="w-full px-4 py-2 border border-white/20 rounded-md bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
        />
        {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
      </div>

      <a href="/login/student" className="block text-center text-blue-300 hover:underline">
        Already have an account? Go to Login
      </a>

      <button 
        type="submit"
        className="w-full bg-gradient-to-r from-green-600 to-indigo-600 text-white py-2.5 px-4 rounded-md shadow-md hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200 font-semibold"
      >
        Create Account
      </button>
    </form>
  </div>
</div>

    )
  }

  export default Signup