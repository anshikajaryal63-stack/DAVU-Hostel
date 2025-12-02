import React from "react";

const HostelFeeStructurePage = () => {
  const container = {
    maxWidth: "900px",
    margin: "40px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#ffffff",
  };

  const header = {
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "32px",
    color: "#053B50",
    fontWeight: "bold",
  };

  const sectionTitle = {
    fontSize: "22px",
    fontWeight: "600",
    margin: "20px 0 10px 0",
    color: "#176B87",
  };

  const table = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px",
  };

  const th = {
    border: "1px solid #ccc",
    padding: "14px",
    backgroundColor: "#E3F4F4",
    fontWeight: "600",
    fontSize: "16px",
    textAlign: "center",
  };

  const td = {
    border: "1px solid #ccc",
    padding: "12px",
    fontSize: "15px",
    textAlign: "center",
  };

  const noteBox = {
    background: "#F8FAFC",
    borderLeft: "5px solid #176B87",
    padding: "14px",
    marginTop: "25px",
    fontSize: "15px",
    lineHeight: "1.6",
  };

  return (
    <div style={container}>
      <h1 style={header}>College Hostel Fee Structure</h1>

      <h2 style={sectionTitle}>1. Accommodation Charges</h2>
      <table style={table}>
        <thead>
          <tr>
            <th style={th}>Room Type</th>
            <th style={th}>Fee (per Semester)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>Single Room</td>
            <td style={td}>₹30,000</td>
          </tr>
          <tr>
            <td style={td}>Double Sharing</td>
            <td style={td}>₹24,000</td>
          </tr>
          <tr>
            <td style={td}>Triple Sharing</td>
            <td style={td}>₹18,000</td>
          </tr>
        </tbody>
      </table>

      <h2 style={sectionTitle}>2. Mess Charges</h2>
      <table style={table}>
        <thead>
          <tr>
            <th style={th}>Meal Type</th>
            <th style={th}>Fee (per Semester)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>Veg Meal</td>
            <td style={td}>₹15,000</td>
          </tr>
          <tr>
            <td style={td}>Non-Veg Meal</td>
            <td style={td}>₹18,000</td>
          </tr>
          <tr>
            <td style={td}>Special Diet</td>
            <td style={td}>₹22,000</td>
          </tr>
        </tbody>
      </table>

      <h2 style={sectionTitle}>3. Additional Charges</h2>
      <table style={table}>
        <thead>
          <tr>
            <th style={th}>Facility</th>
            <th style={th}>Charges</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>Laundry</td>
            <td style={td}>₹2,000 / Semester</td>
          </tr>
          <tr>
            <td style={td}>Electricity (if exceeds limit)</td>
            <td style={td}>As per usage</td>
          </tr>
          <tr>
            <td style={td}>Security Deposit</td>
            <td style={td}>₹5,000 (Refundable)</td>
          </tr>
        </tbody>
      </table>

      <div style={noteBox}>
        <b>Note:</b>
        <ul style={{ marginTop: "10px" }}>
          <li>Fees must be paid before the semester begins.</li>
          <li>Security deposit is refundable at the end of the academic year.</li>
          <li>Mess charges are compulsory for all residents.</li>
          <li>Electricity usage above the limit will be charged separately.</li>
        </ul>
      </div>
    </div>
  );
};

export default HostelFeeStructurePage;
