import React from "react";
import "./App.css";

function Preview({ data, goBack }) {
  return (
    <div className="container">
      <h2>📋 Preview Page</h2>

      <p><b>Name:</b> {data.name}</p>
      <p><b>Email:</b> {data.email}</p>
      <p><b>Password:</b> {"*".repeat(data.password.length)}</p>
      <p><b>Date of Birth:</b> {data.dob}</p>
      <p><b>Course:</b> {data.course}</p>
      <p><b>Agreed:</b> {data.agree ? "Yes" : "No"}</p>

      <button onClick={goBack} style={{marginTop: "15px"}}>⬅ Back</button>
    </div>
  );
}

export default Preview;