// src/Cart.jsx
import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";

import "./Cart.css";
import UpiPayment from "./UPI";

function Cart({ cartData, setCartData }) {
  const [result, setResult] = useState(cartData);
  const [total, setTotal] = useState(0);
  const [showUpi, setShowUpi] = useState(false);

  useEffect(() => setResult(cartData), [cartData]);

  function checkoutCart() {
    const sum = result.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotal(sum);
  }

  function completePayment() {
    toast.success("Payment completed!");

    // ⛔ Removed purchased marking
    setShowUpi(false);
    setCartData([]);
    setResult([]);
    setTotal(0);
  }

  return (
    <div className="cart-box">
      <ToastContainer />

      {result.length > 0 ? result.map((item, index) => (
  <div className="cart-item" key={item.id}>
    <h4>{item.title}</h4>
    <p>₹{item.price * item.quantity}</p>

    <div className="quantity-controls">
      <button
        onClick={() => {
          const newResult = [...result];
          if (newResult[index].quantity > 1) newResult[index].quantity -= 1;
          setResult(newResult);
        }}
      >-</button>

      <span>{item.quantity}</span>

      <button
        onClick={() => {
          const newResult = [...result];
          newResult[index].quantity += 1;
          setResult(newResult);
        }}
      >+</button>
    </div>
  </div>
)) : <h3 className="empty-cart">Cart empty</h3>}

      {result.length > 0 && (
        <div className="checkout-area">
          <button className="cart-btn" onClick={checkoutCart}>Checkout</button>

          {total > 0 && (
            <div>
              <h2>Total: ₹{total}</h2>
              <button className="cart-btn" onClick={() => setShowUpi(true)}>Pay Now</button>
            </div>
          )}

          {showUpi && (
            <UpiPayment
              amount={total}
              onSuccess={completePayment}
              onCancel={() => setShowUpi(false)}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default Cart;
