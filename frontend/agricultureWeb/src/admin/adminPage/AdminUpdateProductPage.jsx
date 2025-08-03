import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ApiService from "../../service/ApiService";
import { toast, ToastContainer } from "react-toastify";

const AdminUpdateProductPage = () => {
  const [product, setProduct] = useState({
    id: 0,
    productName: "",
    image: "",
    price: 0,
    quantity: 0,
    unit: "",
    description: "",
    // categoryId: 1,
  });
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState(0);
  const { id } = useParams();
  const navigate = useNavigate();

  const loadProductById = async (id) => {
    try {
      const result = await ApiService.getProductById(id);
      if (result.statusCode === 200) {
        const data = {
          id: result.product.id,
          productName: result.product.productName,
          image: result.product.image,
          price: result.product.price,
          quantity: result.product.quantity,
          unit: result.product.unit,
          description: result.product.description,
        };
        setProduct(data);
        const categoryData = await ApiService.getCategoryByName(
          result.product.categoryName
        );
        setCategoryId(categoryData.category.id);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadProductById(id);
  }, [id]);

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

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    try {
      const data = {
        productName: product.productName,
        image: product.image,
        price: product.price,
        quantity: product.quantity,
        unit: product.unit,
        description: product.description,
      };
      console.log(data, id, categoryId);
      const result = await ApiService.updateProduct(id, data, categoryId);
      if (result.statusCode === 200) {
        toast.success("Cập nhật sản phẩm thành công");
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
          <h2 className="text-[18px] font-semibold">Cập nhật sản phẩm</h2>
        </div>
        <div className="flex gap-x-3 bg-white border-[1px] border-gray-300 rounded-md p-3 min-h-[550px]">
          <div className="w-[40%] p-3 ">
            {/* <img
              src={`/products/${product.image}`}
              alt={product.productName}
              className="w-full h-[400px] object-cover rounded-2xl"
            /> */}
            <div className="flex flex-col items-center gap-4">
              {/* Avatar preview */}
              <div className="w-56 h-56 rounded-2xl overflow-hidden border border-gray-300">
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
          <div className="w-[60%] pl-5 py-2 pr-2 border-l-[1px] border-gray-300">
            <form method="post" onSubmit={handleUpdateProduct}>
              <div className="flex gap-x-3 items-end mb-4">
                <label htmlFor="" className="text-[16px] font-roboto w-[200px]">
                  Tên sản phẩm
                </label>
                <input
                  type="text"
                  name="productName"
                  id="productName"
                  className="flex-1 px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                  value={product.productName}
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
                  value={categoryId}
                  className="flex-1 border-[1px] border-gray-300 rounded-md px-2 py-[4px]"
                  onChange={(e) => setCategoryId(e.target.value)}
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
                  className="flex-1 px-2 py-[4px] border-[1px] border-gray-300 rounded-md min-h-[100px]"
                  onChange={handleInputChange}
                ></textarea>
              </div>
              <div className="mt-4">
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#13BA94] rounded-md text-white text-[18px] font-roboto cursor-pointer hover:opacity-70"
                >
                  Cập nhật
                </button>
              </div>
            </form>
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

export default AdminUpdateProductPage;
