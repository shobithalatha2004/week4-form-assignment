import React, { useState } from "react";
import "./App.css";

function Form({ sendData }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    dob: "",
    course: "",
    agree: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      alert("Please fill all required fields");
      return;
    }

    if (!formData.agree) {
      alert("Please accept terms");
      return;
    }

    sendData(formData);
  };

  return (
    <div className="container">
      <h2>🚀 Registration Form</h2>

      <form onSubmit={handleSubmit}>
        
        <label>Name</label>
        <input name="name" value={formData.name} onChange={handleChange} />

        <label>Email</label>
        <input name="email" value={formData.email} onChange={handleChange} />

        <label>Password</label>
        <input type="password" name="password" value={formData.password} onChange={handleChange} />

        <label>Date of Birth</label>
        <input type="date" name="dob" value={formData.dob} onChange={handleChange} />

        <label>Course</label>
        <select name="course" value={formData.course} onChange={handleChange}>
          <option value="">Select Course</option>
          <option>React</option>
          <option>Java</option>
          <option>Python</option>
        </select>

        <label>
          <input type="checkbox" name="agree" checked={formData.agree} onChange={handleChange} />
          Agree to terms
        </label>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Form;