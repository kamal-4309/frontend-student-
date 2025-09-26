import React, { useState,useEffect } from "react";
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from "react-redux";
import { setStudentdata } from "../../slices/data";
import request from "../../util/request";
const Dashboard = () => {

const navigate = useNavigate()
const dispatch = useDispatch()
const studentdata = useSelector ((state)=>state.data.studentdata)

const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await request.get("/dashboard");

        dispatch(setStudentdata(res.data));
      } catch (err) {
        console.error(err);
        navigate("/login/admin"); 
      }
    };

    fetchData();
  }, []);

  
 const filteredData = studentdata.filter((data) =>
    Object.values(data).some((val) =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black p-8">
  <h2 className="text-3xl font-bold text-white mb-6">Admin Dashboard</h2>
      <div className="relative w-72 mb-6">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"fill="none" stroke="currentColor" strokeWidth="2"strokeLinecap="round" strokeLinejoin="round"className="text-gray-400">
            <path d="M21 21l-4.34-4.34" /><circle cx="11" cy="11" r="8" />
          </svg>
        </span>
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          type="search"
          placeholder="Search"
          className="w-150 pl-10 p-2 border text-white border-indigo-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
      </div>
  <div className="overflow-x-auto bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20">
    <table className="min-w-full table-auto border-collapse text-white">
      <thead>
        <tr className="bg-blue-600/70 text-white">
          <th className="px-4 py-2 text-left">First Name</th>
          <th className="px-4 py-2 text-left">Last Name</th>
          <th className="px-4 py-2 text-left">Age</th>
          <th className="px-4 py-2 text-left">DOB</th>
          <th className="px-4 py-2 text-left">Parent</th>
          <th className="px-4 py-2 text-left">Email</th>
          <th className="px-4 py-2 text-left">Contact</th>
          <th className="px-4 py-2 text-left">Gender</th>
          <th className="px-4 py-2 text-left">Degree</th>
          <th className="px-4 py-2 text-left">Course</th>
        </tr>
      </thead>
      <tbody>
        {filteredData.map((data, index) => (
          <tr
            key={index}
            className="border-b border-white/20 hover:bg-white/10 transition duration-200"
          >
            <td className="px-4 py-2">{data.first_name}</td>
            <td className="px-4 py-2">{data.last_name}</td>
            <td className="px-4 py-2">{data.age}</td>
            <td className="px-4 py-2">{data.dob}</td>
            <td className="px-4 py-2">{data.parent_name}</td>
            <td className="px-4 py-2">{data.email}</td>
            <td className="px-4 py-2">{data.contact}</td>
            <td className="px-4 py-2">{data.gender}</td>
            <td className="px-4 py-2">{data.degree}</td>
            <td className="px-4 py-2">{data.course}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>
  );
};

export default Dashboard;
