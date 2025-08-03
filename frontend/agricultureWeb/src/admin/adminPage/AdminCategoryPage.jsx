import React, { useEffect, useState } from "react";
import { IoSearch } from "react-icons/io5";
import ApiService from "../../service/ApiService";
import { formatDate } from "../../utils/formatDate";
import { FaPencilAlt, FaTrashAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AdminCategoryPage = () => {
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

  return (
    <div>
      <div>
        <div className="grid grid-cols-3 gap-x-3 mb-5 mt-2 p-3 bg-white border-[1px] border-gray-300 rounded-2xl">
          <div className="flex flex-col">
            <label htmlFor="" className="mb-2 text-[17px] font-roboto">
              Tên danh mục
            </label>
            <div className="relative w-full max-w-md">
              <input
                type="search"
                name="searchByName"
                placeholder="Tìm kiếm..."
                className="w-full px-4 pr-10 py-2 border-[1px] border-gray-300 rounded-md text-[16px] font-roboto"
                // value={searchByName}
                // onChange={(e) => setSearchByName(e.target.value)}
              />
              <button
                type="button"
                // onClick={() =>
                //   handleSearchProductByNameContaining(searchByName)
                // }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black cursor-pointer"
              >
                <IoSearch size={20} />
              </button>
            </div>
          </div>
          <div className="flex items-end">
            <button
              className="w-[150px] bg-[#2671e0] text-white rounded-md px-2 py-[8px] text-[16px] font-semibold cursor-pointer"
              onClick={loadCategories}
            >
              RESET
            </button>
          </div>
        </div>
        <div className="mt-2 p-3 bg-white border-[1px] border-gray-300 rounded-xl">
          <div className="mt-2 mb-5 flex justify-end">
            <button className="w-[150px] bg-[#13BA94] text-white rounded-md px-2 py-[8px] text-[16px] font-semibold cursor-pointer">
              THÊM
            </button>
          </div>
          <div className="mt-2">
            <table className="min-w-full border-[1px] border-gray-300">
              <thead className="border-[1px] border-gray-300">
                <tr className="bg-[#EEF2F7] text-left text-gray-700 text-[15px] font-roboto">
                  <th className="px-3 py-2 border">ID</th>
                  <th className="px-3 py-2 border">Tên danh mục</th>
                  <th className="px-3 py-2 border">Ngày tạo</th>
                  <th className="px-3 py-2 border">Ngày chỉnh sửa</th>
                  <th className="px-3 py-2 border">Action</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id} className="font-roboto">
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      {category.id}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      {category.categoryName}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      {formatDate(category.createAt)}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      {formatDate(category.updateAt)}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      <div className="flex items-center justify-between">
                        <FaPencilAlt
                          className="text-yellow-500 cursor-pointer"
                          onClick={() =>
                            navigate(
                              `/admin/categories/updateCategory/${category.id}`
                            )
                          }
                        />
                        <FaTrashAlt
                          className="text-red-500 cursor-pointer"
                          //   onClick={() => {
                          //     setShowModalDeleteProduct(true);
                          //     setSelectedProductIdToDelete(product.id);
                          //   }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminCategoryPage;
