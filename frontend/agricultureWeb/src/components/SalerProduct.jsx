import React, { useEffect, useState } from "react";
import { CmsBanner3, CmsBanner4 } from "../assets";
import Slider from "react-slick";
import ApiService from "../service/ApiService";
import { formatCurrency } from "../utils/formatCurrency";
import { useNavigate } from "react-router-dom";

const SalerProduct = () => {
  const [salerProducts, setSalerProducts] = useState([]);
  const navigate = useNavigate();

  const loadSalerProduct = async () => {
    try {
      const result = await ApiService.findTop10ProductOrderByPriceAsc();
      if (result.statusCode === 200) {
        setSalerProducts(result.productList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadSalerProduct();
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 3,
  };

  return (
    <div>
      <div>
        {/* BANNER */}
        <div className="flex gap-x-3 mb-10">
          <div className="relative w-[40%] rounded-md overflow-hidden">
            <img
              className="w-full h-full object-cover"
              src={CmsBanner3}
              alt="CmsBanner1"
            />
            <div className="absolute inset-0 bg-opacity-40 flex flex-col justify-center px-8 text-white">
              <p className="text-sm">SALE UP TO 30% OFF</p>
              <h2 className="text-2xl font-bold mt-2">
                Best Online Shopping Store
              </h2>
              <a
                href="#"
                className="underline mt-2 hover:text-green-200 text-sm"
              >
                Shop Now
              </a>
            </div>
          </div>
          <div className="relative w-[60%] rounded-md overflow-hidden">
            <img
              className="w-full h-full object-cover"
              src={CmsBanner4}
              alt="CmsBanner1"
            />
            <div className="absolute inset-0 bg-opacity-40 flex flex-col justify-center px-8 text-white">
              <p className="text-sm">SALE UP TO 30% OFF</p>
              <h2 className="text-2xl font-bold mt-2">
                Best Online Shopping Store
              </h2>
              <a
                href="#"
                className="underline mt-2 hover:text-green-200 text-sm"
              >
                Shop Now
              </a>
            </div>
          </div>
        </div>
        <h2 className="text-[34px] font-roboto text-center">
          Sản phẩm bán chạy
        </h2>
        <div className="slider-container mt-5 px-2">
          <Slider {...settings}>
            {salerProducts.map((product) => (
              <div key={product.id} className=" rounded-md px-2">
                <div className="overflow-hidden">
                  <img
                    src={`/products/${product.image}`}
                    alt={product.productName}
                    className="w-full h-[250px] object-cover cursor-pointer border-[1px] border-gray-300 hover:scale-105 duration-300"
                    onClick={() => navigate(`/products/${product.id}`)}
                  />
                </div>
                <div className="mt-2 px-2">
                  <h2 className="text-[17px] font-roboto">
                    {product.productName}
                  </h2>
                  <p className="text-[17px] font-roboto text-red-500 my-[5px]">
                    {formatCurrency(product.price)}
                  </p>
                  <div className="flex gap-x-2 items-center justify-between mb-2">
                    <button
                      type="button"
                      className="cursor-pointer bg-red-500 text-white px-3 py-[4px] font-roboto rounded-md"
                      onClick={() => navigate(`/products/${product.id}`)}
                    >
                      Chi tiết
                    </button>
                    <button
                      type="button"
                      className="cursor-pointer bg-[#3BB77E] text-white px-3 py-[4px] font-roboto rounded-md"
                    >
                      THÊM
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default SalerProduct;
