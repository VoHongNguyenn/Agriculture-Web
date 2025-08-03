import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ApiService from "../../service/ApiService";
import { toast } from "react-toastify";

const AdminUpdateCategoryPage = () => {
  const [category, setCategory] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();

  const loadCategoryById = async (categoryId) => {
    try {
      const result = await ApiService.getCategoryById(categoryId);
      if (result.statusCode === 200) {
        setCategory(result.category);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadCategoryById(id);
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCategory((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateCategoryById = async (e) => {
    e.preventDefault();
    try {
      const data = {
        categoryName: category.categoryName,
      };
      const result = await ApiService.updateCategoryById(category.id, data);
      if (result.statusCode === 200) {
        navigate("/admin/categories");
        toast.success("Cập nhật thành công");
      }
    } catch (error) {
      console.log(error);
      const errorMessage =
        error?.response?.data?.message || "Đã xảy ra lỗi, vui lòng thử lại.";
      toast.error(errorMessage);
    }
  };

  return (
    <div>
      <div>
        <h2 className="text-[18px] font-roboto">Cập nhật danh mục sản phẩm</h2>
        <div className="min-h-[550px] bg-white border-[1px] border-gray-300 rounded-md p-2 mt-2">
          <div className="w-[60%] p-2">
            <form action="" onSubmit={handleUpdateCategoryById}>
              <div className="flex gap-x-3 w-full items-end mb-3">
                <h2 className="text-[17px] font-roboto w-[200px]">
                  Mã danh mục sản phẩm
                </h2>
                <p className="flex-1 text-[17px] font-roboto bg-[#e4e7eb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                  {category.id}
                </p>
              </div>
              <div className="flex gap-x-3 items-end mb-4">
                <label htmlFor="" className="text-[16px] font-roboto w-[200px]">
                  Tên danh mục
                </label>
                <input
                  type="text"
                  name="categoryName"
                  id="categoryName"
                  className="flex-1 px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                  value={category.categoryName}
                  onChange={handleInputChange}
                />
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
    </div>
  );
};

export default AdminUpdateCategoryPage;
