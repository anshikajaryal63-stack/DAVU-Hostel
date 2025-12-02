import React, { useState, useEffect } from "react";
import axios from "axios";

const FeedbackList = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = "http://localhost:5000/api/feedback"; // Backend endpoint

  // Fetch feedbacks from backend
  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get(API_URL);
      // Sort newest first
      const sorted = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setFeedbacks(sorted);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch feedbacks");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  // Delete a feedback
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setFeedbacks(feedbacks.filter((f) => f._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete feedback");
    }
  };

  return (
    <div style={{ width: "90%", margin: "30px auto", fontFamily: "Poppins" }}>
      <h2 style={{ textAlign: "center", color: "#2c3e50" }}>Feedback List</h2>

      {loading ? (
        <p style={{ textAlign: "center" }}>Loading feedbacks...</p>
      ) : error ? (
        <p style={{ color: "red", textAlign: "center" }}>{error}</p>
      ) : feedbacks.length === 0 ? (
        <p style={{ textAlign: "center" }}>No feedbacks found.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {feedbacks.map((f) => (
            <div key={f._id} style={cardStyle}>
              <p><strong>Student:</strong> {f.studentName}</p>
              <p><strong>Room:</strong> {f.roomNo}</p>
              <p><strong>Message:</strong> {f.message}</p>
              <p><strong>Date:</strong> {new Date(f.createdAt).toLocaleString()}</p>
              <button onClick={() => handleDelete(f._id)} style={deleteBtn}>Delete</button>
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

const deleteBtn = {
  padding: "6px 12px",
  background: "#e74c3c",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  marginTop: "10px",
};

export default FeedbackList;
