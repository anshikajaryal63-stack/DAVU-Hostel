import React, { useState, useEffect } from "react";
import axios from "axios";

const PaymentGateway = () => {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [formData, setFormData] = useState({
    studentName: "",
    studentId: "",
    email: "",
    mobile: "",
    amount: "",
  });

  const [cardData, setCardData] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    cardHolder: "",
  });

  const [netBankingData, setNetBankingData] = useState({
    bankName: "",
    userId: "",
    password: "",
  });

  const [upiData, setUpiData] = useState({
    upiId: "",
  });

  const [timer, setTimer] = useState(300);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleCardChange = (e) => {
    let value = e.target.value;
    if (e.target.name === "cardNumber") {
      // Auto-format card number: xxxx xxxx xxxx xxxx
      value = value.replace(/\D/g, "").substring(0, 16);
      value = value.replace(/(.{4})/g, "$1 ").trim();
    }
    setCardData({ ...cardData, [e.target.name]: value });
  };
  const handleNetBankingChange = (e) => setNetBankingData({ ...netBankingData, [e.target.name]: e.target.value });
  const handleUpiChange = (e) => setUpiData({ ...upiData, [e.target.name]: e.target.value });

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const handlePay = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        paymentMethod,
        ...(paymentMethod === "card" ? cardData : {}),
        ...(paymentMethod === "netbanking" ? netBankingData : {}),
        ...(paymentMethod === "upi" ? upiData : {}),
      };
      const response = await axios.post("http://localhost:5000/api/payment/save", payload);
      alert("Payment Successful! Transaction ID: " + response.data.transactionId);
      window.location.href = "/payment history";
    } catch (error) {
      console.log(error);
      alert("Payment Failed!");
    }
  };

  return (
    <div className="pay-container">
      <style>{`
        .pay-container { max-width: 550px; margin: 40px auto; padding: 30px; background:#fff; border-radius:14px; box-shadow:0px 6px 20px rgba(0,0,0,0.15); font-family:'Arial', sans-serif;}
        .pay-title { font-size:28px; font-weight:bold; text-align:center; color:#343a40; margin-bottom:20px;}
        .method-box { display:flex; justify-content:space-between; margin-bottom:20px;}
        .method-btn { flex:1; padding:12px; margin:0 6px; border:2px solid #ddd; border-radius:8px; cursor:pointer; text-align:center; font-size:16px; background:#fafafa; transition: all 0.3s ease;}
        .method-btn.active { border-color:#343a40; background:#e3f2fd; font-weight:bold;}
        .form-box { display:flex; flex-direction:column; gap:14px;}
        .form-box input, .form-box select { padding:12px; border:2px solid #ddd; border-radius:8px; outline:none; font-size:16px;}
        .form-box input:focus, .form-box select:focus { border-color:#343a40; box-shadow:0px 0px 6px rgba(30,136,229,0.4);}
        .pay-btn { margin-top:10px; padding:14px; background:#343a40; border:none; color:white; font-size:18px; border-radius:8px; cursor:pointer; width:100%;}
        .pay-btn:hover { background:#23272b;}
        .timer { text-align:center; font-size:18px; margin-bottom:15px; color:#d9534f; font-weight:bold;}
        .scanner-box { text-align:center; margin-bottom:20px;}
        .scanner-box img { width:200px; height:200px;}
        h4 { margin-top:15px; color:#343a40; }
      `}</style>

      <h2 className="pay-title">Hostel Payment Gateway</h2>

      {timer > 0 && <div className="timer">Time Left: {formatTime(timer)}</div>}

      <form onSubmit={handlePay}>
        <div className="form-box">
          <input type="text" name="studentName" placeholder="Full Name" required onChange={handleChange} />
          <input type="text" name="studentId" placeholder="Student ID" required onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" required onChange={handleChange} />
          <input type="text" name="mobile" placeholder="Mobile Number" required onChange={handleChange} />
          <input type="number" name="amount" placeholder="Amount (₹)" required onChange={handleChange} />
        </div>

        <h3 style={{ marginTop: "20px" }}>Select Payment Method:</h3>
        <div className="method-box">
          <div className={`method-btn ${paymentMethod === "card" && "active"}`} onClick={() => setPaymentMethod("card")}>Card</div>
          <div className={`method-btn ${paymentMethod === "upi" && "active"}`} onClick={() => setPaymentMethod("upi")}>UPI</div>
          <div className={`method-btn ${paymentMethod === "netbanking" && "active"}`} onClick={() => setPaymentMethod("netbanking")}>Net Banking</div>
        </div>

        {/* Card Form */}
        {paymentMethod === "card" && (
          <>
            <h4>Card Details</h4>
            <div className="form-box">
              <input type="text" name="cardNumber" placeholder="Card Number" required value={cardData.cardNumber} onChange={handleCardChange} />
              <input type="text" name="expiry" placeholder="MM/YY" required value={cardData.expiry} onChange={handleCardChange} />
              <input type="password" name="cvv" placeholder="CVV" required value={cardData.cvv} onChange={handleCardChange} />
              <input type="text" name="cardHolder" placeholder="Cardholder Name" required value={cardData.cardHolder} onChange={handleCardChange} />
            </div>
          </>
        )}

        {/* Net Banking Form */}
        {paymentMethod === "netbanking" && (
          <>
            <h4>Net Banking Details</h4>
            <div className="form-box">
              <select name="bankName" required value={netBankingData.bankName} onChange={handleNetBankingChange}>
                <option value="">Select Bank</option>
                <option value="HDFC">HDFC</option>
                <option value="ICICI">ICICI</option>
                <option value="SBI">SBI</option>
                <option value="Axis">Axis Bank</option>
              </select>
              <input type="text" name="userId" placeholder="User ID" required value={netBankingData.userId} onChange={handleNetBankingChange} />
              <input type="password" name="password" placeholder="Password" required value={netBankingData.password} onChange={handleNetBankingChange} />
            </div>
          </>
        )}

        {/* UPI Form */}
        {paymentMethod === "upi" && (
          <>
            <h4>UPI Payment</h4>
            <div className="form-box">
              <input type="text" name="upiId" placeholder="Enter UPI ID" required value={upiData.upiId} onChange={handleUpiChange} />
            </div>
            <div className="scanner-box">
              <p>Scan QR Code to pay</p>
              <img src="https://i.pinimg.com/736x/f6/fb/c4/f6fbc4deadbcc5287d59fff163191cee.jpg" alt="UPI QR" />
            </div>
          </>
        )}

        <button type="submit" className="pay-btn">Proceed to Pay</button>
      </form>
    </div>
  );
};

export default PaymentGateway;
