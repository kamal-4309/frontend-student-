import React from "react";
import { CheckCircleIcon } from "@heroicons/react/24/solid";

const Formstatus = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-6 max-w-sm w-full text-center">
        <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto" />
        <h2 className="text-2xl font-bold text-gray-800 mt-4">
          Form Submitted!
        </h2>
        <p className="text-gray-600 mt-2">
          Your form has been submitted successfully.
        </p>
      </div>
    </div>
  );
};

export default Formstatus;
