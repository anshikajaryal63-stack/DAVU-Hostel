import React, { useState } from "react";

export default function FeedbackPage() {
  const [formData, setFormData] = useState({
    name: "",
    room: "",
    rating: "",
    feedback: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Feedback Submitted Successfully!");
    console.log(formData);
  };

  // INTERNAL CSS
  const styles = {
    container: {
      maxWidth: "550px",
      margin: "40px auto",
      padding: "25px",
      borderRadius: "15px",
      backgroundColor: "#f9f9f9",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      fontFamily: "Arial, sans-serif",
    },
    title: {
      textAlign: "center",
      fontSize: "28px",
      fontWeight: "bold",
      color: "#333",
      marginBottom: "20px",
    },
    label: {
      fontWeight: "600",
      marginBottom: "6px",
      display: "block",
      color: "#444",
    },
    input: {
      width: "100%",
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      marginBottom: "15px",
      fontSize: "15px",
    },
    textarea: {
      width: "100%",
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      height: "100px",
      marginBottom: "15px",
      fontSize: "15px",
    },
    button: {
      width: "100%",
      padding: "12px",
      backgroundColor: " #343a40",
      color: "white",
      fontSize: "18px",
      border: "none",
      borderRadius: "10px",
      cursor: "pointer",
      fontWeight: "bold",
    },
    buttonHover: {
      backgroundColor: " #343a40",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Hostel Feedback Form</h2>

      <form onSubmit={handleSubmit}>
        <label style={styles.label}>Student Name</label>
        <input
          style={styles.input}
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>Room Number</label>
        <input
          style={styles.input}
          type="text"
          name="room"
          placeholder="Enter room number"
          value={formData.room}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>Rating (1 to 5)</label>
        <input
          style={styles.input}
          type="number"
          name="rating"
          min="1"
          max="5"
          placeholder="Rate your experience"
          value={formData.rating}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>Feedback</label>
        <textarea
          style={styles.textarea}
          name="feedback"
          placeholder="Write your feedback..."
          value={formData.feedback}
          onChange={handleChange}
          required
        ></textarea>

        <button style={styles.button} type="submit">
          Submit Feedback
        </button>
      </form>
    </div>
  );
}
