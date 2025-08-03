import React, { useEffect, useState } from "react";
import { IoSearch } from "react-icons/io5";
import ApiService from "../../service/ApiService";
import { formatCurrency } from "../../utils/formatCurrency";
import { FaEye, FaPencilAlt, FaTrashAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import Modal from "../adminComponent/Modal";

const AdminProductPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchByName, setSearchByName] = useState("");
  const [showModalDeleteProduct, setShowModalDeleteProduct] = useState(false);
  const [selectedProductIdToDelete, setSelectedProductIdToDelete] = useState(0);
  const navigate = useNavigate();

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
    loadProducts();
  }, []);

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

  const handleDeleteProductById = async (productId) => {
    try {
      const result = await ApiService.deleteProductById(productId);
      if (result.statusCode === 200) {
        toast.success("Xoá sản phẩm thành công");
        loadProducts();
        setSelectedProductIdToDelete(0);
      }
    } catch (error) {
      console.log(error);
      toast.error("Xoá sản phẩm thất bại");
    }
  };

  const handleSearchProductByNameContaining = async (productName) => {
    try {
      if (!productName) {
        toast.error("Nhập tên sản phẩm cần tìm");
      } else {
        const result = await ApiService.findProductByNameContaining(
          productName
        );
        if (result.statusCode === 200) {
          setProducts(result.productList);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearchProductByCategoryName = async (categoryId) => {
    try {
      if (categoryId === "ALL") {
        loadProducts();
        return;
      }
      const result = await ApiService.getProductByCategoryId(categoryId);
      if (result.statusCode === 200) {
        setProducts(result.productList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleCloseModalDeleteProduct = () => {
    setShowModalDeleteProduct(false);
  };

  return (
    <div>
      <div>
        <div className="grid grid-cols-3 gap-x-3 bg-white border-[1px] border-gray-300 rounded-md">
          <div className="flex flex-col p-3 ">
            <label htmlFor="" className="mb-2 text-[16px] font-roboto">
              Tìm theo tên
            </label>
            <div className="relative w-full max-w-md">
              <input
                type="search"
                name="searchByName"
                placeholder="Tìm kiếm..."
                className="w-full px-4 pr-10 py-2 border-[1px] border-gray-300 rounded-md text-[16px] font-roboto"
                value={searchByName}
                onChange={(e) => setSearchByName(e.target.value)}
              />
              <button
                type="button"
                onClick={() =>
                  handleSearchProductByNameContaining(searchByName)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black cursor-pointer"
              >
                <IoSearch size={20} />
              </button>
            </div>
          </div>
          <div className="flex flex-col p-3 ">
            <label htmlFor="" className="mb-2 text-[16px] font-roboto">
              Danh mục
            </label>
            <select
              name="searchByCategoryId"
              id="searchByCategoryId"
              className="px-4 py-2 border-[1px] border-gray-300 rounded-md text-[16px] font-roboto"
              onChange={(e) =>
                handleSearchProductByCategoryName(e.target.value)
              }
            >
              <option value="ALL">ALL</option>
              {/* <option value="ADMIN">ADMIN</option>
              <option value="STAFF">STAFF</option>
              <option value="CUSTOMER">CUSTOMER</option> */}
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.categoryName}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-3 bg-white p-3 border-[1px] border-gray-300 rounded-md">
          <div className="flex justify-end mt-2 mb-5">
            <button
              className="px-7 py-[5px] text-[16px] font-roboto bg-[#13BA94] text-white rounded-md hover:opacity-70 cursor-pointer"
              onClick={() => navigate("/admin/products/addProduct")}
            >
              Thêm sản phẩm
            </button>
          </div>
          <div className="mt-5">
            <table className="min-w-full border-[1px] border-gray-300">
              <thead className="border-[1px] border-gray-300">
                <tr className="bg-[#EEF2F7] text-left text-gray-700 text-[15px] font-roboto">
                  <th className="px-3 py-2 border">ID</th>
                  <th className="px-3 py-2 border">Tên sản phẩm</th>
                  <th className="px-3 py-2 border">Giá bán</th>
                  <th className="px-3 py-2 border">Số lượng</th>
                  <th className="px-3 py-2 border">Thể loại</th>
                  <th className="px-3 py-2 border">Đơn vị</th>
                  <th className="px-3 py-2 border">Action</th>
                  {/* <th className="p-3 border">Status</th>
              <th className="p-3 border">Action</th> */}
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="font-roboto">
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      {product.id}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      <div className="flex gap-x-3 items-center">
                        <img
                          src={`/products/${product.image}`}
                          alt={product.productName}
                          className="w-[45px] h-[45px] object-cover rounded-2xl cursor-pointer"
                          onClick={() =>
                            navigate(`/admin/products/${product.id}`)
                          }
                        />
                        <span>{product.productName}</span>
                      </div>
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      {formatCurrency(product.price)}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      {product.quantity}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      {product.categoryName}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      {product.unit}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      <div className="flex items-center justify-between">
                        <FaEye
                          className="text-blue-500 cursor-pointer"
                          onClick={() =>
                            navigate(`/admin/products/${product.id}`)
                          }
                        />
                        <FaPencilAlt
                          className="text-yellow-500 cursor-pointer"
                          onClick={() =>
                            navigate(
                              `/admin/products/updateProduct/${product.id}`
                            )
                          }
                        />
                        <FaTrashAlt
                          className="text-red-500 cursor-pointer"
                          // onClick={() => handleDeleteProductById(product.id)}
                          onClick={() => {
                            setShowModalDeleteProduct(true);
                            setSelectedProductIdToDelete(product.id);
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {showModalDeleteProduct && (
          <Modal
            isOpen={showModalDeleteProduct}
            onClose={handleCloseModalDeleteProduct}
            text={"Bạn có muốn xoá sản phẩm này không"}
            action={() => handleDeleteProductById(selectedProductIdToDelete)}
          />
        )}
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

export default AdminProductPage;
