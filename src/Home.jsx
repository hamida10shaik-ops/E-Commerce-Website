// src/Home.jsx
import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import Cart from "./Cart";
import Navbar from "./Navbar";
import UpiPayment from "./UPI";
import Footer from "./Footer";

import "./Home.css";

function Home() {
  const [data, setData] = useState([]);
  const [cart, setCart] = useState([]);
  const [allData, setAllData] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [input, setInput] = useState("");
  const [showUpi, setShowUpi] = useState(false);
  const [upiAmount, setUpiAmount] = useState(0);
  const [upiProduct, setUpiProduct] = useState(null);

  // ⭐ Fetch Products
  async function fetchData() {
    const res = await fetch("https://fakestoreapi.com/products");
    const json = await res.json();
    setData(json);
    setAllData(json);
  }

  useEffect(() => {
    fetchData();
  }, []);

  // ⭐ Categories
  const categories = [
    "All",
    "men's clothing",
    "jewelery",
    "women's clothing",
    "electronics"
  ];

  function setCategory(cat) {
    if (cat === "All") return setData(allData);
    setData(allData.filter(item => item.category === cat));
  }

  // ⭐ Search Filter
  useEffect(() => {
    const filtered = allData.filter(item =>
      item.title.toLowerCase().includes(input.toLowerCase())
    );
    setData(filtered);
  }, [input, allData]);

  // ⭐ Add to Cart
  function addToCart(item) {
    if (cart.find(p => p.id === item.id)) {
      toast.info(`${item.title} already in cart`);
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
      toast.success(`${item.title} added to cart`);
    }
  }

  // ⭐ Buy Now UPI
  function buyNow(product) {
    setUpiAmount(product.price);
    setUpiProduct(product);
    setShowUpi(true);
  }

  function completeDirectPayment() {
    toast.success(`You purchased ${upiProduct.title}!`);
    setShowUpi(false);
    setUpiProduct(null);
  }

  return (
    <div className="home-container">

      {/* ⭐ NAVBAR */}
      <Navbar cartCount={cart.length} onCartClick={() => setShowCart(true)} />

      <h1 className="page-title">FakeStore Premium Gallery</h1>
      <h3 className="subtitle">Search, filter and shop with style ✨</h3>

      {/* ⭐ Search */}
      <input
        className="search-input"
        placeholder="Search products..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      {/* ⭐ Category Buttons */}
      <div className="category-bar">
        {categories.map(cat => (
          <button key={cat} className="cat-btn" onClick={() => setCategory(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <ToastContainer />

      {/* ⭐ Products */}
      <div className="products-grid">
        {data.length > 0 ? (
          data.map(item => (
            <div key={item.id} className="product-card">

              <div className="product-image-wrapper">
                <img src={item.image} alt={item.title} />
              </div>

              <h4 className="product-title">{item.title}</h4>
              <p className="price">₹{item.price}</p>

              <div className="btns">
                <button onClick={() => addToCart(item)}>Add to Cart</button>
                <button onClick={() => buyNow(item)}>Buy Now</button>
              </div>

            </div>
          ))
        ) : (
          <p className="no-results">No products found</p>
        )}
      </div>

      {/* ⭐ Cart Popup */}
      {showCart && (
        <div className="cart-popup">
          <Cart
            cartData={cart}
            setCartData={setCart}
            markPurchased={() => {}}
          />
          <button className="close-btn" onClick={() => setShowCart(false)}>
            Close
          </button>
        </div>
      )}

      {/* ⭐ Buy Now Popup */}
      {showUpi && (
        <div className="cart-popup">
          <UpiPayment
            amount={upiAmount}
            onSuccess={completeDirectPayment}
            onCancel={() => setShowUpi(false)}
          />
        </div>
      )}

      {/* ⭐ FOOTER */}
      <Footer />

    </div>
  );
}

export default Home;
