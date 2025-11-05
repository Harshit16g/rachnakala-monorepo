import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, ...rest }) => {
  return (
    <label className="block">
      {label && <span className="text-sm text-gray-700 mb-1 block">{label}</span>}
      <input
        {...rest}
        className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary ${rest.className ?? ''}`}
      />
    </label>
  );
};

export default Input;
