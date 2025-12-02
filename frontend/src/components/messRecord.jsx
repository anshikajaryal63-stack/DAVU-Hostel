import React, { useEffect, useState } from "react";
import axios from "axios";

const MessRecords = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/mess/bill")
      .then(res => {
        const sorted = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setRecords(sorted);
        setLoading(false);
      })
      .catch(err => {
        console.error(err.response?.data || err.message || err);
        setError("Failed to fetch mess records");
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ width: "90%", margin: "30px auto", fontFamily: "Poppins" }}>
      <h2 style={{ textAlign: "center", color: "#2c3e50" }}>Mess Records</h2>

      {loading ? (
        <p style={{ textAlign: "center" }}>Loading records...</p>
      ) : error ? (
        <p style={{ color: "red", textAlign: "center" }}>{error}</p>
      ) : records.length === 0 ? (
        <p style={{ textAlign: "center" }}>No mess records found.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {records.map((r) => (
            <div key={r._id} style={cardStyle}>
              <p><strong>Student:</strong> {r.studentName}</p>
              <p><strong>Room:</strong> {r.roomNo}</p>
              <p><strong>Meals:</strong> {r.selectedMeals.map(m => `${m.meal} x${m.qty}`).join(", ")}</p>
              <p><strong>Total:</strong> ₹{r.total}</p>
              <p><strong>Date:</strong> {new Date(r.createdAt).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const cardStyle = {
  background: "#fff",
  padding: "15px",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

export default MessRecords;
