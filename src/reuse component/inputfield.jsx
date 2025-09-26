import React from 'react'

const InputField = ({ label, type = "text", name, value, onChange, error, placeholder= "" }) => {
  return (
    <div>

<label htmlFor= {name}
className="block text-sm font-medium text-gray-700 mb-1"> {label}
</label>

<input type={type} 
name ={name}
value = {value}
onChange ={onChange}
placeholder = {placeholder}
className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"/>

{error && <p className="text-red-400 text-sm mt-1">{error}</p>}
</div>
  )
}

export default InputField

