import React, { useState } from "react";
import axios from "axios";

const MessBilling = () => {
  const mealsList = [
    { name: "Breakfast", price: 40 },
    { name: "Lunch", price: 80 },
    { name: "Snacks", price: 30 },
    { name: "Dinner", price: 90 },
  ];

  const [studentName, setStudentName] = useState("");
  const [roomNo, setRoomNo] = useState("");
  const [selectedMeals, setSelectedMeals] = useState({});
  const [total, setTotal] = useState(0);

  const handleSelect = (meal, qty) => {
    setSelectedMeals((prev) => ({
      ...prev,
      [meal.name]: { ...meal, qty: Number(qty) },
    }));
  };

  const calculateBill = () => {
    const sum = Object.values(selectedMeals).reduce(
      (acc, item) => acc + item.price * item.qty,
      0
    );
    setTotal(sum);
  };

  const handleSubmit = async () => {
    try {
      const formattedMeals = Object.values(selectedMeals).map((item) => ({
        meal: item.name,
        price: item.price,
        qty: item.qty,
      }));

      const payload = {
        studentName,
        roomNo,
        selectedMeals: formattedMeals,
        total,
      };

      await axios.post("http://localhost:5000/api/mess/bill", payload);
      alert("Bill stored successfully ✅");
      setStudentName("");
      setRoomNo("");
      setSelectedMeals({});
      setTotal(0);
    } catch (error) {
      alert("Error saving bill");
      console.log(error);
    }
  };

  return (
    <div style={{ width: "90%", margin: "30px auto", fontFamily: "Poppins" }}>
      <h2 style={{ textAlign: "center", color: "#2c3e50" }}>Mess Billing</h2>

      <div style={formContainer}>
        <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          style={inputStyle}
        />
        <input
          type="text"
          placeholder="Room Number"
          value={roomNo}
          onChange={(e) => setRoomNo(e.target.value)}
          style={inputStyle}
        />

        <h4>Select Meals</h4>
        {mealsList.map((meal) => (
          <div key={meal.name} style={mealRow}>
            <span>{meal.name} (₹{meal.price})</span>
            <input
              type="number"
              min="0"
              onChange={(e) => handleSelect(meal, e.target.value)}
              style={{ ...inputStyle, width: "70px" }}
            />
          </div>
        ))}

        <button onClick={calculateBill} style={btnStyle}>Calculate Total</button>
        <div style={totalBox}>Total Bill: ₹{total}</div>
        <button onClick={handleSubmit} style={{ ...btnStyle, background: "#2ecc71" }}>
          Save Bill
        </button>
      </div>
    </div>
  );
};

const formContainer = {
  maxWidth: "600px",
  margin: "20px auto",
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  border: "1px solid #ddd",
  borderRadius: "8px",
};

const btnStyle = {
  width: "100%",
  background: "#343a40",
  border: "none",
  padding: "12px",
  color: "#fff",
  cursor: "pointer",
  borderRadius: "6px",
  marginTop: "15px",
  fontSize: "16px",
};

const mealRow = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "10px",
};

const totalBox = {
  marginTop: "20px",
  background: "#e8f5e9",
  borderRadius: "6px",
  padding: "12px",
  fontWeight: "600",
};

export default MessBilling;
