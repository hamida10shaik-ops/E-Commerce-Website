// src/UpiPayment.jsx
import React, { useState } from "react";
import QRCode from "react-qr-code";
import { toast } from "react-toastify";
import "./Upi.css";

function UpiPayment({ amount, onSuccess, onCancel }) {
  const [upiId, setUpiId] = useState("");
  const [selectedApp, setSelectedApp] = useState("");
  const [activeTab, setActiveTab] = useState("upiId");
  const [waiting, setWaiting] = useState(false);
  const [success, setSuccess] = useState(false);

  function handlePayment() {
    // --- CASH ON DELIVERY ---
    if (activeTab === "cod") {
      toast.success("Order placed with Cash on Delivery!");
      setTimeout(() => onSuccess(), 1000);
      return;
    }

    // --- UPI VALIDATION ---
    if (activeTab === "upiId") {
      if (!selectedApp) {
        toast.error("Select a UPI App");
        return;
      }
      if (!upiId || !upiId.includes("@")) {
        toast.error("Enter a valid UPI ID");
        return;
      }
    }

    // --- PROCESSING ---
    setWaiting(true);

    setTimeout(() => {
      setWaiting(false);
      setSuccess(true);

      setTimeout(() => {
        setSuccess(false);
        toast.success("Payment Successful!");
        onSuccess();
      }, 1200);
    }, 2500);
  }

  const qrValue = `upi://pay?pa=${upiId || "merchant@upi"}&pn=FakeStore&am=${amount}&cu=INR`;

  return (
    <div className="upi-container">
      <div className="upi-card">
        {/* SUCCESS SCREEN */}
        {success && (
          <div className="success-box">
            <div className="success-circle">
              <div className="success-tick">✔</div>
            </div>
            <p className="success-text">Payment Successful</p>
          </div>
        )}

        {/* WAITING SCREEN */}
        {!success && waiting && (
          <div className="waiting-box">
            <div className="loader-ring"></div>
            <p className="wait-text">Waiting for payment...</p>
            <p className="scan-info">Complete the payment in your UPI app</p>
          </div>
        )}

        {/* MAIN UI */}
        {!waiting && !success && (
          <>
            <h2>UPI Payment</h2>
            <p className="amount">Amount: ₹{amount}</p>

            {/* TABS */}
            <div className="upi-tabs">
              <button
                className={activeTab === "upiId" ? "tab active" : "tab"}
                onClick={() => setActiveTab("upiId")}
              >
                UPI ID
              </button>
              <button
                className={activeTab === "qr" ? "tab active" : "tab"}
                onClick={() => setActiveTab("qr")}
              >
                Scan QR
              </button>
              <button
                className={activeTab === "cod" ? "tab active" : "tab"}
                onClick={() => setActiveTab("cod")}
              >
                Cash on Delivery
              </button>
            </div>

            {/* UPI ID TAB */}
            {activeTab === "upiId" && (
              <>
                <div className="upi-apps">
                  {["Google Pay", "PhonePe", "Paytm"].map((app) => (
                    <button
                      key={app}
                      className={`upi-app-btn ${
                        selectedApp === app ? "selected" : ""
                      }`}
                      onClick={() => setSelectedApp(app)}
                    >
                      {app}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  className="upi-input"
                  placeholder="Enter UPI ID (e.g. name@upi)"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
              </>
            )}

            {/* QR TAB */}
            {activeTab === "qr" && (
              <div className="qr-section">
                <h3>Scan to Pay</h3>
                <div className="qr-box">
                  <QRCode size={180} value={qrValue} />
                </div>
                <p className="scan-text">Use any UPI app to scan</p>
              </div>
            )}

            {/* COD TAB */}
            {activeTab === "cod" && (
              <div className="cod-box">
                <h3>Cash on Delivery</h3>
                <p>Your order will be placed and paid at delivery.</p>
              </div>
            )}

            {/* PAYMENT BUTTON */}
            <button className="pay-btn" onClick={handlePayment}>
              {activeTab === "cod" ? "Place Order" : `Pay ₹${amount}`}
            </button>

            {/* CANCEL */}
            <button className="cancel-btn" onClick={onCancel}>
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default UpiPayment;
