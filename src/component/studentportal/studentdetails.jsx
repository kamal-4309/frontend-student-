import React, { useEffect } from "react";
import { toast } from "react-toastify";
import { useSelector, useDispatch } from "react-redux";
import { setStudentprofile } from "../../slices/studentprofile";
import request from "../../util/request";

const StudentDetails = () => {
const dispatch = useDispatch()
const StudentProfile = useSelector ((state)=>state.StudentProfile.Studentprofile)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          toast.error("You must be logged in");
          return;
        }

        const res = await request.get("/studentprofile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      dispatch(setStudentprofile(res.data))
      }
       catch (err) {
        console.error(err);
        toast.error("Failed to load profile");
      }
    };

    fetchProfile();
  }, []);

  if (!StudentProfile) 
    return <p>No student data found</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-20">
      <div className="bg-blue-600 text-white px-6 py-3 rounded-t-lg shadow-md">
        <h2 className="text-lg font-bold">STUDENT PROFILE</h2>
      </div>

      <div className="bg-white shadow-md rounded-b-lg p-6">
        <div className="flex gap-6">
          <div className="flex flex-col items-center w-1/4">
            <img src={`http://localhost:5000${StudentProfile.photo_path}`}
              alt="Profile"
              className="w-40 h-40 rounded-md object-cover border"/>
           
          </div>

          <div className="w-3/4 grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <p>Student Name: {StudentProfile.first_name} {StudentProfile.last_name}</p>
            <p>Course: {StudentProfile.course}</p>
            <p>Degree: {StudentProfile.degree}</p>
            <p>Email: {StudentProfile.email}</p>
            <p>Age: {StudentProfile.age}</p>
            <p>Contact: {StudentProfile.contact}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
