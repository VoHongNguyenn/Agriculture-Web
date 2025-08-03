import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ApiService from "../service/ApiService";
import { formatCurrency } from "../utils/formatCurrency";
import { useSelector } from "react-redux";

const ProductsPage = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const cart = useSelector((state) => state.auth.cartList);
  const navigate = useNavigate();

  const loadCategories = async () => {
    try {
      const result = await ApiService.getAllCategory();
      if (result.statusCode === 200) {
        setCategories(result.categoryList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const loadProducts = async () => {
    try {
      const result = await ApiService.getAllProduct();
      if (result.statusCode === 200) {
        setProducts(result.productList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadCategories();
    loadProducts();
  }, []);

  const navigateToSingleProduct = (id) => {
    navigate(`/products/${id}`);
  };

  const handleAddProductToCart = async (cartId, productId, quantity) => {
    if (ApiService.isCustomer) {
      const addProductToCartRequest = {
        cartId: cartId,
        productId: productId,
        quantity: quantity,
      };
      const result = await ApiService.addProductToCart(addProductToCartRequest);
      if (result.statusCode === 200) {
        console.log("Add product to cart success");
      }
    } else {
      navigate("/loginCustomer");
    }
  };

  const handleGetProductByCategoryId = async (categoryId) => {
    try {
      const result = await ApiService.getProductByCategoryId(categoryId);
      if (result.statusCode === 200) {
        setProducts(result.productList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="max-w-[1380px] mx-auto">
        <div className="flex gap-x-3 items-center text-[18px] font-semibold">
          <Link to={"/"}>Home</Link>
          <p>/</p>
          <p>Products</p>
        </div>
        <div className="mt-10 flex gap-x-4 items-start">
          <div className="w-1/4 border-[1px] border-gray-200 rounded-md">
            <h2 className="p-2 text-white bg-green-500 font-semibold text-[20px]">
              Danh mục sản phẩm
            </h2>
            <div>
              {categories.map((category, index) => (
                <div
                  key={category.id}
                  className={`text-[18px] font-roboto cursor-pointer ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-100"
                  } p-4`}
                  onClick={() => handleGetProductByCategoryId(category.id)}
                >
                  <p>{category.categoryName}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="w-3/4 grid grid-cols-4 gap-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="border-[1px] border-gray-200 rounded-md shadow-md overflow-hidden"
              >
                <div>
                  <img
                    src={`../../public/products/${product.image}`}
                    alt={product.productName}
                    className="w-full h-[200px] object-cover cursor-pointer hover:scale-105 duration-300"
                    onClick={() => navigateToSingleProduct(product.id)}
                  />
                </div>
                <div className="mt-3 p-2">
                  <p className="text-[17px] font-semibold">
                    {product.productName}
                  </p>
                  <p className="text-red-500 text-[16px] font-semibold">
                    {formatCurrency(product.price)}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <button
                      className="py-[4px] px-3 bg-green-400 text-white text-[17px] font-roboto rounded-md cursor-pointer"
                      onClick={() =>
                        handleAddProductToCart(cart.id, product.id, 1)
                      }
                    >
                      ADD
                    </button>
                    <p
                      className="text-red-500 font-roboto text-[16px] cursor-pointer"
                      onClick={() => navigateToSingleProduct(product.id)}
                    >
                      Chi tiết
                    </p>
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

export default ProductsPage;
