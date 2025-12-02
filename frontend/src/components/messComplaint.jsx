import React, { useState } from "react";
import axios from "axios";

export default function MessComplaintForm() {
  const [form, setForm] = useState({
    studentName: "",
    roomNo: "",
    complaintType: "Food Quality",
    description: "",
  });
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const API_URL = "http://localhost:5000/api/mess-complaints"; // replace with your backend URL

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post(API_URL, form)
      .then(() => {
        setSuccess("Complaint submitted successfully!");
        setError("");
        setForm({ studentName: "", roomNo: "", complaintType: "Food Quality", description: "" });
      })
      .catch(() => {
        setError("Failed to submit complaint");
        setSuccess("");
      });
  };

  // Internal CSS
  const containerStyle = { padding: "20px", maxWidth: "500px", margin: "0 auto", fontFamily: "Arial, sans-serif", backgroundColor: "#f4f4f9", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" };
  const titleStyle = { textAlign: "center", marginBottom: "20px", color: "#333" };
  const inputStyle = { padding: "10px", width: "100%", marginBottom: "15px", borderRadius: "4px", border: "1px solid #ccc", fontSize: "14px" };
  const buttonStyle = { padding: "10px 15px", backgroundColor: "#007bff", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer", width: "100%", fontSize: "16px" };
  const messageStyle = { textAlign: "center", marginBottom: "15px", color: success ? "green" : "red" };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Submit Mess Complaint</h2>

      {error && <p style={messageStyle}>{error}</p>}
      {success && <p style={messageStyle}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <input
          style={inputStyle}
          type="text"
          name="studentName"
          placeholder="Student Name"
          value={form.studentName}
          onChange={handleChange}
          required
        />
        <input
          style={inputStyle}
          type="text"
          name="roomNo"
          placeholder="Room Number"
          value={form.roomNo}
          onChange={handleChange}
          required
        />
        <select style={inputStyle} name="complaintType" value={form.complaintType} onChange={handleChange}>
          <option value="Food Quality">Food Quality</option>
          <option value="Cleanliness">Cleanliness</option>
          <option value="Other">Other</option>
        </select>
        <textarea
          style={{ ...inputStyle, height: "100px" }}
          name="description"
          placeholder="Complaint Description"
          value={form.description}
          onChange={handleChange}
          required
        />
        <button style={buttonStyle} type="submit">Submit Complaint</button>
      </form>
    </div>
  );
}
