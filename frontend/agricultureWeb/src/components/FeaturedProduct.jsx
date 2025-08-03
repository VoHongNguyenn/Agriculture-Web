import React, { useEffect, useState } from "react";
import ApiService from "../service/ApiService";
import { formatCurrency } from "../utils/formatCurrency";
import { CmsBanner1, CmsBanner2 } from "../assets";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const FeaturedProduct = () => {
  const [featuedProducts, setFeaturedProducts] = useState([]);
  const navigate = useNavigate();

  const loadFeaturedProducts = async () => {
    try {
      const result = await ApiService.getAllProduct();
      setFeaturedProducts(result.productList);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const handleAddProductToCart = async (cartId, productId, quantity) => {
    try {
      if (ApiService.isCustomer()) {
        const data = {
          cartId: cartId,
          productId: productId,
          quantity: quantity,
        };
        const result = await ApiService.addProductToCart(data);
        if (result.statusCode === 200) {
          navigate("/cart");
        }
      } else {
        toast.error("Bạn phải đăng nhập để thêm sản phẩm vào giỏ.");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="mt-5">
        {/* <h2 className="text-center text-[30px] font-fredoka">
          Sản phẩm tiêu biểu
        </h2> */}
        <h2 className="text-[#334B35] font-fredoka text-5xl text-center ">
          Sản phẩm tiêu biểu
        </h2>
        <div className="mt-5 grid grid-cols-6 gap-3">
          {featuedProducts.length > 0 &&
            featuedProducts.slice(0, 12).map((product) => (
              <div
                key={product.id}
                className="min-h-[200px] p-2 overflow-hidden border-[1px] border-gray-300 rounded-md shadow-md"
              >
                <div className="mb-[4px]">
                  <img
                    src={`/products/${product.image}`}
                    alt={product.name}
                    className="w-full h-[210px] object-cover cursor-pointer hover:scale-105 duration-300"
                    onClick={() => navigate(`/products/${product.id}`)}
                  />
                </div>
                <div>
                  <p className="text-[18px] font-semibold">
                    {product.productName}
                  </p>
                  <p className="text-[16px] text-red-600 font-semibold">
                    {formatCurrency(product.price)}
                  </p>
                  <div className="flex items-center justify-between mt-2 font-roboto">
                    <button
                      className="py-[4px] px-3 bg-[#3BB77E] text-white font-bold rounded-md cursor-pointer"
                      onClick={() => handleAddProductToCart(1, 1, 1)}
                    >
                      ADD
                    </button>
                    <button
                      className="py-[4px] px-3 bg-red-500 text-white font-roboto rounded-md cursor-pointer"
                      onClick={() => navigate(`/products/${product.id}`)}
                    >
                      Xem chi tiết
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
        <div className="flex gap-x-5 my-10">
          {/* phần banner ngăn cách với phần bên dưới */}
          {/* Banner 1 */}
          <div className="relative w-1/2 rounded-md overflow-hidden">
            <img
              className="w-full h-full object-cover"
              src={CmsBanner1}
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
          {/* Banner 2 */}
          <div className="relative w-1/2 rounded-md overflow-hidden">
            <img
              className="w-full h-full object-cover"
              src={CmsBanner2}
              alt="CmsBanner2"
            />
            <div className="absolute inset-0 bg-opacity-40 flex flex-col justify-center px-8 text-white">
              <p className="text-sm">NEW ARRIVALS</p>
              <h2 className="text-2xl font-bold mt-2">
                Fresh Organic Vegetables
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
      </div>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocus
        Loss
        draggable
        pauseOnHover
      />
    </div>
  );
};

export default FeaturedProduct;
