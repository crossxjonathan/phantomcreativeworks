/* eslint-disable no-unused-vars */
import React, { useState } from 'react';

const InputText = ({
  name,
  label,
  type,
  id,
  placeholder,
  spellCheck,
  className,
  onChange,
  validate,
  value,
  ...props
}) => {
  const [values, setValues] = useState('');
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValues(newValue);

    let isValid = validate ? validate(newValue) : newValue.trim() !== '';

    setStatus(isValid ? 'success' : 'failed');

    if (onChange) {
      onChange(e);
    }
  };

  return (
    <form className="input-form">
      <div className="form-group">
        <label htmlFor={id}>{label}</label>
        <input
          {...props}
          name={name}
          type={type}
          id={id}
          spellCheck={spellCheck}
          required
          placeholder={placeholder}
          className={`input-field ${status} ${className}`}
          value={value}
          onChange={handleChange}
        />
      </div>
      {status && (
        <p className={`status-text ${status}`}>
          {status === 'success' ? '' : 'Please Fill Out This Field'}
        </p>
      )}
    </form>
  );
};

export default InputText;
