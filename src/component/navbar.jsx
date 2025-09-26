import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false); 
    navigate("/login/student");
  };

  return (
    
<nav className="fixed top-0 left-0 w-full bg-white/20 backdrop-blur-md border-b border-white/30 shadow-md">
  <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-end items-center h-16">
    <div className="flex items-center space-x-4">



      {/*check navabar  */}
            {isLoggedIn ? ( 
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-gray-700 font-medium hover:text-red-600 transition-colors">
                Logout
              </button>
              
            ) : (

              
              <>
              <button
  onClick={() => navigate("/login/student")}
  className="px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors">
  Student Login
</button>
<button
  onClick={() => navigate("/login/admin")}
  className="px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors">
  Admin Login
</button>

                {/* <button
                  onClick={() => navigate("/signup")}
                  className="px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors">
                  Sign Up
                </button> */}


                   <button
                  onClick={() => navigate("/studentportal")}
                  className="px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors">
                  Student Portal
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}




