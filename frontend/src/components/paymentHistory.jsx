import React, { useEffect, useState } from "react";
import axios from "axios";

const PaymentHistory = () => {
  const [payments, setPayments] = useState([]);

  const fetchPayments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/payment/history");
      setPayments(res.data);
    } catch (error) {
      alert("Failed to load payment history");
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <>
      <style>{`
        .history-container {
          max-width: 1062px;
          margin: 40px auto;
          padding: 20px;
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0px 4px 12px rgba(0,0,0,0.1);
        }

        .history-title {
          font-size: 28px;
          font-weight: bold;
          text-align: center;
          color: #343a40;
          margin-bottom: 25px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th, td {
          border: 1px solid #ddd;
          padding: 12px;
          text-align: center;
        }

        th {
          background: #343a40;
          color: white;
        }

        tr:nth-child(even) {
          background: #f5f5f5;
        }

        .go-back {
          text-align: center;
          margin-top: 20px;
        }

        .back-btn {
          padding: 10px 20px;
          background: #343a40;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }

        .back-btn:hover {
          background: #343a40;
        }
      `}</style>

      <div className="history-container">
        <h2 className="history-title">Payment History</h2>

        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Student ID</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Amount (₹)</th>
              <th>Method</th>
              <th>Transaction ID</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {payments.length > 0 ? (
              payments.map((p, index) => (
                <tr key={index}>
                  <td>{p.studentName}</td>
                  <td>{p.studentId}</td>
                  <td>{p.email}</td>
                  <td>{p.mobile}</td>
                  <td>{p.amount}</td>
                  <td>{p.paymentMethod}</td>
                  <td>{p.transactionId}</td>
                  <td>{new Date(p.createdAt).toLocaleString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8">No payment records found.</td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="go-back">
          <button className="back-btn" onClick={() => window.location.href = "/payment-gateway"}>
            Go Back
          </button>
        </div>
      </div>
    </>
  );
};

export default PaymentHistory;
