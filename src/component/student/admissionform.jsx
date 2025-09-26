import axios from 'axios';
import React from 'react'
import { useState,useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { setGender } from '../../slices/dropdown';
import { setDegree } from '../../slices/dropdown';
import { setCourse } from '../../slices/dropdown';
import InputField  from '../../reuse component/inputfield'
import SelectField from '../../reuse component/selectfield';
import request from '../../util/request';

  const AdmissionForm = () => {

    const [formData, setFormData] = useState({
      first_name: '',
      last_name: '',
      age: '',
      dob: '',
      parent_name: '',
      email: '',
      contact: '',
      gender: '',
      degree: '',
      course: '',
      photo: null
      
    });
const dispatch = useDispatch()
const GenderOptions = useSelector((state)=>state.dropdownoption.gender)
const DegreeOptions = useSelector((state)=>state.dropdownoption.degree)
const CourseOptions = useSelector((state)=>state.dropdownoption.course)

const [errors,setErrors] = useState({})
const navigate = useNavigate()

useEffect(()=>{
  const fetchData = async()=>{
    try{
      const GenderOptions = await request.get("/gender")
      const CourseOptions = await request.get("/course")
      const DegreeOptions = await request.get("/degree")

dispatch(setGender(GenderOptions.data.Gender))
dispatch(setDegree(DegreeOptions.data.Degree))
dispatch(setCourse(CourseOptions.data.Course))

console.log(GenderOptions.data, DegreeOptions.data, CourseOptions.data)

    }
    catch(err){
      console.log("error fetching options",err)
    }
  }
  fetchData()
},[])


  const handleChange = (e)=>{
    const {name,value} = e.target
    setFormData((prev)=>({...prev,[name]:value}))
  }


  const validateForm = () => {
    let newErrors = {};
  

    if(formData.first_name == ""){
      newErrors.first_name = "please enter the firstname"
    }
    else if(!(/^[A-Za-z ]+$/).test(formData.first_name)){
      newErrors.first_name = "name should be character"
    }

      if(formData.last_name == ""){
      newErrors.last_name = "please enter the lastname"
    }
    else if(!(/^[A-Za-z ]+$/).test(formData.last_name)){
      newErrors.last_name = "name should be character"
    }
if(formData.age == ""){
  newErrors.age = "please enter the age"
}
else if(!(/^[0-9]{1,3}$/).test(formData.age)){
  newErrors.age = "age should be number"

}

 if(formData.parent_name == ""){
      newErrors.parent_name = "please enter the parents name"
    }
    else if(!(/^[A-Za-z ]+$/).test(formData.parent_name)){
      newErrors.parent_name = "parent name should be character"
    }
    
    if(formData.email==""){
    newErrors.email = "please enter email"
    }
  else if (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(formData.email)){
     newErrors.email = "Invalid email "
  }
  if(formData.contact == ""){
    newErrors.contact = "please enter contact number"
   }
   else if (!(/^[0-9]{10}$/).test(formData.contact)){
    newErrors.contact = "contact number should be ten  digit"
   }
   if (!formData.dob) {
  newErrors.dob = "please enter date of birth";
} else {
  const dobDate = new Date(formData.dob);
  const age =
    new Date().getFullYear() -
    dobDate.getFullYear() -
    (new Date().getMonth() < dobDate.getMonth() ||
    (new Date().getMonth() === dobDate.getMonth() &&
      new Date().getDate() < dobDate.getDate())
      ? 1
      : 0);

  if (age < 21 || age > 22) { // since 2003-2005 means 20–22 yrs range
    newErrors.dob = "Age must be between 21 and 22 years";
  }
}

 return newErrors;
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const error = validateForm()
    setErrors(error)

      if(Object.keys(error).length>0){
        return;
      }

  try{

       const data = new FormData();
    for (let key in formData) {
      data.append(key, formData[key]);
    }
const res = await request.post("/admissionform", data, {
  headers: { "Content-Type": "multipart/form-data" }
});
 console.log(res.data)
  toast.success("form submited")
  navigate("/formstatus")
  }

  catch(err){
    if(err.response){
      toast.error(err.response.data.error)
    }
    else{
      toast.error("form submission failed")
    }
  }
}
    
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 p-6">
    <form onSubmit={handleSubmit}
    className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-10 space-y-8">
      <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
        Student Admission Form
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
              <InputField label = "First Name"
              name= "first_name"
              type= "text"
              onChange={handleChange}
              value={formData.first_name}
              error={errors.first_name} />
        </div>


        <div>
              <InputField label = "Last Name"
              name= "last_name"
              type= "text"
              onChange={handleChange}
              value={formData.last_name}
              error={errors.last_name} />
        </div>
      </div>


      <div className="grid md:grid-cols-2 gap-6">
        <div>
              <InputField label = "Age"
              name= "age"
              type= "number"
              onChange={handleChange}
              value={formData.age}
              error={errors.age} />
        </div>


        <div>
             <InputField 
  label="Date of Birth"
  name="dob"
  type="date"
  onChange={handleChange}
  value={formData.dob}
  error={errors.dob}
  min="2003-01-01"
  max="2005-12-31"/>

        </div>
      </div>



      <div>
            <InputField label = "Parent's Name"
              name= "parent_name"
              type= "text"
              onChange={handleChange}
              value={formData.parent_name}
              error={errors.parent_name} />
        
      </div>


      <div className="grid md:grid-cols-2 gap-6">
        <div>
  
          <InputField label = "Email"
              name= "email"
              type= "email"
              onChange={handleChange}
              value={formData.email}
              error={errors.email} />
        </div>
        <div>
        <InputField label = "Contact Number"
              name= "contact"
              type= "number"
              onChange={handleChange}
              value={formData.contact}
              error={errors.contact} />
        </div>
      </div>

      <div>
      <SelectField  label= "Gender"
      name = "gender" 
      value={formData.gender}
      onChange={handleChange}   
      options={GenderOptions}
      optionkey='id'
      optionvalue='gender'
      optionlabel='gender'
      error={errors.gender} />
      
      </div>


<div className="grid md:grid-cols-2 gap-6">
 
  <div>

<SelectField
  label="Degree"
  name="degree"
  value={formData.degree}      
  onChange={handleChange}      
  options={DegreeOptions}      
  optionkey="id"              
  optionvalue="degree_name"    
  optionlabel="degree_name"    
  error={errors.degree} />

  </div>

  <div>
    <SelectField
  label="Course"
  name="course"
  value={formData.course}
  onChange={handleChange}       
  options={CourseOptions}       
  optionkey="id"                
  optionvalue="course_name"     
  optionlabel="course_name"     
  error={errors.course} />

  </div>
</div>
<div>
  <label className="block text-sm font-medium text-gray-700 mb-1">
    Upload Photo
  </label>
  <input
    type="file"
    name="photo"
    accept="image/*"
    onChange={(e) => setFormData((prev) => ({ ...prev, photo: e.target.files[0] }))}
    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
  />
  {errors.photo && (
    <p className="text-red-500 text-xs mt-1">{errors.photo}</p>
  )}
</div>

      <div className="flex justify-center">
        <button
          type="submit"
          className="w-full sm:w-auto bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition duration-300">
          Submit
        </button>
      </div>
    </form>
  </div>

    )
  }

  export default AdmissionForm