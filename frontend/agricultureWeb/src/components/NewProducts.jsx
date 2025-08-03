import React, { useEffect, useState } from "react";
import ApiService from "../service/ApiService";
import { formatCurrency } from "../utils/formatCurrency";
import { newProductImage } from "../assets";
import { useNavigate } from "react-router-dom";

const NewProducts = () => {
  const [newProducts, setNewProducts] = useState([]);
  const navigate = useNavigate();

  const loadNewProducts = async () => {
    try {
      const result = await ApiService.getAllProduct();
      if (result.statusCode === 200) {
        setNewProducts(result.productList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadNewProducts();
  }, []);

  return (
    <div>
      <div className="my-10">
        <div className="border-b-[1px] border-gray-300">
          <h2 className="font-roboto text-[28px]">Sản phẩm mới</h2>
        </div>
        <div className="flex gap-x-3 mt-5">
          <div className="w-1/5">
            <img
              className="w-full h-[320px] object-cover"
              src={newProductImage}
              alt="newProductImage"
            />
          </div>
          <div className="w-4/5 grid grid-cols-5 gap-3">
            {newProducts.length > 0 &&
              newProducts.slice(0, 5).map((product) => (
                <div
                  key={product.id}
                  className="min-h-[200px] p-2 overflow-hidden border-[1px] border-gray-300 rounded-md shadow-md"
                >
                  <div className="mb-[4px]">
                    <img
                      src={`/products/${product.image}`}
                      alt={product.name}
                      className="w-full h-[210px] object-cover cursor-pointer"
                      onClick={() => navigate(`products/${product.id}`)}
                    />
                  </div>
                  <div>
                    <p className="text-[18px] font-roboto">
                      {product.productName}
                    </p>
                    <p className="text-[16px] text-red-600 font-roboto">
                      {formatCurrency(product.price)}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <button className="py-[4px] px-3 bg-green-500 text-white font-roboto rounded-md cursor-pointer">
                        ADD
                      </button>
                      <button
                        className="py-[4px] px-3 bg-red-500 text-white font-roboto rounded-md cursor-pointer"
                        onClick={() => navigate(`products/${product.id}`)}
                      >
                        Xem chi tiết
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewProducts;
