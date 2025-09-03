 
import React, { useState } from 'react';
export default function ControlledInput({ onSubmit}) {
 const [value, setValue] = useState("");
  const handleChange = (e) => {
    setValue(e.target.value);
  }
 const handleSubmit = (e) => {
 e.preventDefault();
 if(!value.trim()) return;
 onSubmit(value);
 setValue("");
 }
 
 return(
    <form onSubmit={handleSubmit}>
        <h2>Form data</h2>
        <input value={value}
        onChange={handleChange}
        placeholder="Enter a message" />
        <button type='submit'>Send</button>
    </form>
 );
}
   
 