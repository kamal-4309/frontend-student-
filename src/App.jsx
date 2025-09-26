import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Signup from "./component/student/studentsignup";
import Login from "./component/student/studentlogin";
import Navbar from "./component/navbar"; 
import Error from "./component/student/error";
import AdminLogin from "./component/admin/adminlogin";
import AdmissionForm from "./component/student/admissionform";
import Dashboard from "./component/admin/dashboard";
import Formstatus from "./component/student/formstatus";
import Student from "./component/studentportal/student";
import StudentDetails from "./component/studentportal/studentdetails";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); 
  }, []);

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <ToastContainer
        position="top-right" autoClose={1000} hideProgressBar={true} newestOnTop={true} closeOnClick
        pauseOnHover draggable toastStyle={{ marginTop: "100px" }}/>

      <Routes>
        <Route path="/" element={<Navigate to="/login/student" />} />
         <Route path="/signup" element={<Signup /> } />
        <Route path="/login/student" element={<Login setIsLoggedIn={setIsLoggedIn} />}  />
        <Route path="/login/admin" element={<AdminLogin setIsLoggedIn={setIsLoggedIn} />}  />
        <Route path="/admissionform" element={<AdmissionForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/formstatus" element={<Formstatus />} />
        <Route path="/studentportal" element={<Student />} />
        <Route path="/studentdetails" element={<StudentDetails />} />
        

        <Route path="*" element={<Error />} />

      </Routes>
    </Router>
  );
}

export default App;
