import React from 'react';

const SelectField = ({
  label,
  name,
  value,
  onChange,
  error,
  options = [],
  placeholder = "Select an option",
  optionkey = "id",
  optionvalue = "value",
  optionlabel = "label"
}) => {
  return (
    <div className="mb-4">

      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
        </label>
      )}

      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm shadow-sm 
        focus:border-blue-500 focus:ring focus:ring-blue-200"
      >
        <option value="">{placeholder}</option>
        {options.map((item) => (
          <option key={item[optionkey]} value={item[optionvalue]}>
            {item[optionlabel]}
          </option>
        ))}
      </select>

      {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default SelectField;


