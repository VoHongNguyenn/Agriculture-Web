import React from "react";
import {
  Banner,
  CustomerComment,
  Difference,
  FeaturedProduct,
  NewProducts,
  Partner,
  SalerProduct,
} from "../components";

const HomePage = () => {
  return (
    <div>
      <div className="max-w-[1400px] mx-auto">
        <Banner />
        <Difference />
        <FeaturedProduct />
        <NewProducts />
        <div className="mt-20">
          <SalerProduct />
        </div>
      </div>
      <div className="bg-[#F0F0F7]">
        <CustomerComment />
      </div>
      <div className="max-w-[1400px] mx-auto">
        <Partner />
      </div>
    </div>
  );
};

export default HomePage;
