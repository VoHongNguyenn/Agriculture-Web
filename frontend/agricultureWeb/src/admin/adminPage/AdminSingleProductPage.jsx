import React, { useEffect, useState } from "react";
import ApiService from "../../service/ApiService";
import { useParams } from "react-router-dom";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDate } from "../../utils/formatDate";

const AdminSingleProductPage = () => {
  const [product, setProduct] = useState({
    id: 0,
    productName: "",
    image: "",
    price: 0,
    quantity: 0,
    unit: "",
    description: "",
    categoryName: "",
    createAt: "",
    updateAt: "",
  });

  const { id } = useParams();

  const loadProductById = async (id) => {
    try {
      const result = await ApiService.getProductById(id);
      if (result.statusCode === 200) {
        setProduct(result.product);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadProductById(id);
  }, [id]);

  return (
    <div>
      <div>
        <div className="mt-2 mb-3">
          <h2 className="text-[18px] font-semibold">Thông tin sản phẩm</h2>
        </div>
        <div className="flex gap-x-10 bg-white p-3 rounded-xl min-h-[550px] border-[1px] border-gray-300">
          <div className="w-3/5">
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Mã sản phẩm</h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-200">
                {product.id}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">
                Tên sản phẩm
              </h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-200">
                {product.productName}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Danh mục</h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-200">
                {product.categoryName}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end my-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Giá bán</h2>
              <p className="flex-1 text-[17px] text-red-600 font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-200">
                {formatCurrency(product.price)}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end my-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Số lượng</h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-200">
                {product.quantity}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end my-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Đơn vị</h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-200">
                {product.unit}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end my-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Ngày tạo</h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-200">
                {formatDate(product.createAt)}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end my-3">
              <h2 className="text-[17px] font-roboto w-[200px]">
                Ngày cập nhật
              </h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-200">
                {formatDate(product.updateAt)}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-start mt-5 my-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Mô tả</h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-200">
                {product.description}
              </p>
            </div>
          </div>
          <div className="w-2/5">
            <img
              src={`/products/${product.image}`}
              alt={product.name}
              className="w-full h-[450px] object-cover border-[1px] border-gray-300 rounded-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSingleProductPage;
