import React from "react";
import DashboardMenu from "../component/hoc/dashboardmenu";

const Order = () => {
  return (
    <div id="dashboard">
      <div className="dashboard-container">
        <DashboardMenu />
        <div className="order-container">
          <div className="title-order">
            <h2>Order</h2>
          </div>
          <div className="table-order">
            <p>Id</p>
            <p>Name product</p>
            <p>Domain</p>
            <p>Estimate</p>
            <p>Status</p>
          </div>
          <div className="table-container">
            <div className="content-order">
              <p>0001</p>
              <p>Mini Commerce full pkg</p>
              <p>-</p>
              <p>3 days</p>
              <p>On Progress</p>
            </div>
            <div className="content-order">
              <p>0002</p>
              <p>Company Web</p>
              <p>www.dummy.com</p>
              <p> 0 days </p>
              <p>Finish</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;
