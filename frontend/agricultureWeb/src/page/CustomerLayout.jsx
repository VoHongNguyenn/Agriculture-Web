import React from "react";
import { Footer, Header } from "../components";
import { Outlet } from "react-router-dom";

const CustomerLayout = () => {
  return (
    <div>
      <div>
        <Header />
        <div className="my-3 min-h-[500px]">
          <Outlet />
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default CustomerLayout;
