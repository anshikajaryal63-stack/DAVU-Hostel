import React, { useState, useEffect } from "react";
import axios from "axios";

export default function ComplaintHistory() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const API_URL = "http://localhost:5000/api/mess-complaints"; // backend URL

  // Fetch complaints (newest first)
  const fetchComplaints = () => {
    axios
      .get(API_URL)
      .then((res) => {
        const sorted = res.data.sort((a, b) => new Date(b.date) - new Date(a.date));
        setComplaints(sorted);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch complaints");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

 
  // Internal CSS
  const containerStyle = { padding: "20px", fontFamily: "Arial, sans-serif", backgroundColor: "#f4f4f9", minHeight: "100vh" };
  const titleStyle = { textAlign: "center", marginBottom: "20px", color: "#333" };
  const tableStyle = { width: "100%", borderCollapse: "collapse", backgroundColor: "#fff", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" };
  const thStyle = { padding: "10px", borderBottom: "2px solid #ddd", backgroundColor: "#007bff", color: "#fff", textAlign: "left" };
  const tdStyle = { padding: "10px", borderBottom: "1px solid #ddd" };
  const buttonStyle = { padding: "5px 10px", backgroundColor: "red", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" };
  const messageStyle = { textAlign: "center", marginBottom: "10px", color: success ? "green" : "red" };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Complaint History</h2>
      {(error || success) && <p style={messageStyle}>{error || success}</p>}

      {loading ? (
        <p style={{ textAlign: "center" }}>Loading complaints...</p>
      ) : complaints.length === 0 ? (
        <p style={{ textAlign: "center" }}>No complaints found.</p>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Student Name</th>
              <th style={thStyle}>Room No</th>
              <th style={thStyle}>Type</th>
              <th style={thStyle}>Description</th>
              <th style={thStyle}>Date</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((c) => (
              <tr key={c._id}>
                <td style={tdStyle}>{c.studentName}</td>
                <td style={tdStyle}>{c.roomNo}</td>
                <td style={tdStyle}>{c.complaintType}</td>
                <td style={tdStyle}>{c.description}</td>
                <td style={tdStyle}>{new Date(c.date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
