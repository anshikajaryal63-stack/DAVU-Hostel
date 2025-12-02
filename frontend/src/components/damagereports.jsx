import React, { useEffect, useState } from "react";
import axios from "axios";

const DamageReports = () => {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/damage");
      setReports(res.data);
    } catch (error) {
      console.error("Error fetching damage reports", error);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#eef4ff",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#213555",
        }}
      >
        Hostel Damage Reports
      </h2>

      <div
        style={{
          maxWidth: "950px",
          margin: "0 auto",
          backgroundColor: "#fff",
          borderRadius: "8px",
          padding: "15px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#1b55e2", color: "#fff" }}>
              <th style={thStyle}>Student Name</th>
              <th style={thStyle}>Room No</th>
              <th style={thStyle}>Damage Type</th>
              <th style={thStyle}>Description</th>
              <th style={thStyle}>Cost</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Reported Date</th>
            </tr>
          </thead>

          <tbody>
            {reports.length > 0 ? (
              reports.map((item, index) => (
                <tr
                  key={index}
                  style={{
                    textAlign: "center",
                    backgroundColor: index % 2 === 0 ? "#f2f6ff" : "#ffffff",
                  }}
                >
                  <td style={tdStyle}>{item.studentName}</td>
                  <td style={tdStyle}>{item.roomNo}</td>
                  <td style={tdStyle}>{item.damageType}</td>
                  <td style={tdStyle}>{item.description}</td>
                  <td style={tdStyle}>₹{item.cost}</td>
                  <td
                    style={{
                      ...tdStyle,
                      color: item.status === "Pending" ? "red" : "green",
                      fontWeight: 600,
                    }}
                  >
                    {item.status}
                  </td>
                  <td style={tdStyle}>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td style={noDataStyle} colSpan="7">
                  No damage reports found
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

export default DamageReports;
