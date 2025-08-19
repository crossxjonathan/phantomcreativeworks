import React, { useState } from "react";
import DashboardMenu from "../component/hoc/dashboardmenu";

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: "0001",
      name: "Mini Commerce full pkg",
      qty: 1,
      price: "Rp. 2.000.000",
      disc: "10%",
    },
    {
      id: "0002",
      name: "Company Web",
      qty: 1,
      price: "Rp. 3.000.000",
      disc: "5%",
    },
  ]);

  const handleIncrement = (index) => {
    const updatedItems = [...cartItems];
    updatedItems[index].qty += 1;
    setCartItems(updatedItems);
  };

  const handleDecrement = (index) => {
    const updatedItems = [...cartItems];
    if (updatedItems[index].qty > 1) {
      updatedItems[index].qty -= 1;
      setCartItems(updatedItems);
    }
  };

  return (
    <div id="dashboard">
      <div className="dashboard-container">
        <DashboardMenu />
        <div className="order-container">
          <div className="title-order">
            <h2>Cart</h2>
          </div>
          <div className="table-order">
            <p>Id</p>
            <p>Name product</p>
            <p colSpan={3}>Qty</p>
            <p>Price</p>
            <p>Disc</p>
          </div>
          <div className="table-container">
            {cartItems.map((item, index) => (
              <div className="content-order" key={item.id}>
                <p>{item.id}</p>
                <p>{item.name}</p>
                <div className="qty-control">
                  <button onClick={() => handleDecrement(index)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => handleIncrement(index)}>+</button>
                </div>
                <p>{item.price}</p>
                <p>{item.disc}</p>
              </div>
            ))}
          </div>
          <div className="calculate-container">
            <h3>
              Subtotal : <span>Rp: 5.000.000</span>
            </h3>
            <h3>
              Disc : <span>15%</span>
            </h3>
            <h3>
              Qty : <span>2</span>
            </h3>
            <h3>
              Total : <span>Rp: 4.250.000</span>
            </h3>
            <div className="button-profile">
              Payment
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
