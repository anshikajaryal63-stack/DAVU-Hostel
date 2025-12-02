import React, { useEffect, useState } from "react";
import axios from "axios";

const PendingDues = () => {
  const [dues, setDues] = useState([]);

  useEffect(() => {
    fetchPendingDues();
  }, []);

  const fetchPendingDues = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/fees/pending");
      setDues(res.data);
    } catch (error) {
      console.error("Error fetching pending dues", error);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f4f7ff",
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#2d3e50",
          letterSpacing: "1px",
        }}
      >
        Pending Fee Dues
      </h2>

      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          backgroundColor: "#fff",
          borderRadius: "10px",
          padding: "15px",
          boxShadow: "0 5px 12px rgba(0,0,0,0.15)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#ff5f5f", color: "#fff" }}>
              <th style={thStyle}>Student Name</th>
              <th style={thStyle}>Roll No</th>
              <th style={thStyle}>Room No</th>
              <th style={thStyle}>Total Fee</th>
              <th style={thStyle}>Paid</th>
              <th style={thStyle}>Pending</th>
              <th style={thStyle}>Last Update</th>
            </tr>
          </thead>

          <tbody>
            {dues.length > 0 ? (
              dues.map((item, index) => (
                <tr
                  key={index}
                  style={{
                    textAlign: "center",
                    backgroundColor: index % 2 === 0 ? "#fff3f3" : "#ffffff",
                  }}
                >
                  <td style={tdStyle}>{item.studentName}</td>
                  <td style={tdStyle}>{item.rollNo}</td>
                  <td style={tdStyle}>{item.roomNo}</td>
                  <td style={tdStyle}>₹{item.totalFee}</td>
                  <td style={tdStyle}>₹{item.amountPaid}</td>
                  <td style={{ ...tdStyle, color: "red", fontWeight: "600" }}>
                    ₹{item.pendingDue}
                  </td>
                  <td style={tdStyle}>
                    {new Date(item.updatedAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td style={noDataStyle} colSpan="7">
                  ✅ No Pending Dues!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const thStyle = {
  padding: "12px",
  fontSize: "14px",
  border: "1px solid #ddd",
};

const tdStyle = {
  padding: "10px",
  fontSize: "13px",
  border: "1px solid #ddd",
};

const noDataStyle = {
  padding: "15px",
  textAlign: "center",
  fontSize: "15px",
};

export default PendingDues;
