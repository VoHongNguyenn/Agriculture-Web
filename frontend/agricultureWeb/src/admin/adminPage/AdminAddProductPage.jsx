import React, { useEffect, useState } from "react";
import ApiService from "../../service/ApiService";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AdminAddProductPage = () => {
  const [product, setProduct] = useState({
    productName: "",
    image: "",
    price: 0,
    quantity: 0,
    unit: "",
    description: "",
    categoryId: 0,
  });
  const [categories, setCategories] = useState([]);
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

  useEffect(() => {
    loadCategories();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProduct((prev) => {
        return { ...prev, image: file.name };
      });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      console.log(product);

      const data = {
        productName: product.productName,
        image: product.image,
        price: product.price,
        quantity: product.quantity,
        unit: product.unit,
        description: product.description,
      };
      const result = await ApiService.addProduct(data, product.categoryId);
      if (result.statusCode === 200) {
        toast.success("Thêm sản phẩm thành công");
        navigate("/admin/products");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div>
        <div className="mb-5">
          <h2 className="text-[18px] font-semibold">Thêm sản phẩm</h2>
        </div>
        <div className="flex gap-x-3 bg-white border-[1px] border-gray-300 rounded-md p-3 min-h-[500px]">
          <div className="w-[60%]">
            <form action="" method="post" onSubmit={handleAddProduct}>
              <div className="flex gap-x-3 items-end mb-4">
                <label
                  htmlFor="productName"
                  className="text-[16px] font-roboto w-[200px]"
                >
                  Tên sản phẩm
                </label>
                <input
                  type="text"
                  name="productName"
                  id="productName"
                  value={product.productName}
                  className="flex-1 px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex gap-x-3 items-end my-4">
                <label
                  htmlFor="price"
                  className="text-[16px] font-roboto w-[200px]"
                >
                  Giá bán
                </label>
                <input
                  type="number"
                  name="price"
                  id="price"
                  min={0}
                  value={product.price}
                  className="flex-1 px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex gap-x-3 items-end my-4">
                <label
                  htmlFor="quantity"
                  className="text-[16px] font-roboto w-[200px]"
                >
                  Số lượng
                </label>
                <input
                  type="number"
                  name="quantity"
                  id="quantity"
                  min={0}
                  value={product.quantity}
                  className="flex-1 px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex gap-x-3 items-end my-4">
                <label htmlFor="" className="text-[16px] font-roboto w-[200px]">
                  Danh mục
                </label>
                <select
                  name="categoryId"
                  id="categoryId"
                  //   value={product.categoryId}
                  className="flex-1 border-[1px] border-gray-300 rounded-md px-2 py-[4px]"
                  onChange={handleInputChange}
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.categoryName}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-x-3 items-end my-4">
                <label
                  htmlFor="unit"
                  className="text-[16px] font-roboto w-[200px]"
                >
                  Đơn vị
                </label>
                <input
                  type="text"
                  name="unit"
                  id="unit"
                  value={product.unit}
                  className="flex-1 px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex gap-x-3 items-start my-4">
                <label
                  htmlFor="description"
                  className="text-[16px] font-roboto w-[200px]"
                >
                  Mô tả
                </label>
                <textarea
                  name="description"
                  id="description"
                  value={product.description}
                  className="flex-1 px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                  onChange={handleInputChange}
                ></textarea>
              </div>
              <div className="mt-4">
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#13BA94] rounded-md text-white text-[18px] font-roboto cursor-pointer hover:opacity-70"
                >
                  Thêm
                </button>
              </div>
            </form>
          </div>
          <div className="w-[40%]">
            <div className="flex flex-col items-center gap-4">
              {/* Avatar preview */}
              <div className="w-48 h-48 rounded-2xl overflow-hidden border border-gray-300">
                <img
                  src={`/products/${product.image}`}
                  alt="ProductImage"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* File input */}
              <input
                type="file"
                name="avatar"
                id="avatar"
                accept="image/*"
                className="file:px-4 file:py-2 file:bg-[#13BA94] file:text-white file:rounded-md file:border-none"
                onChange={handleImageChange}
              />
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

export default AdminAddProductPage;
