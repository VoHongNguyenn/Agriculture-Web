import React, { useEffect, useState } from "react";
import { IoSearch } from "react-icons/io5";
import ApiService from "../../service/ApiService";
import { FaEye, FaPencilAlt, FaTrashAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const AdminProviderPage = () => {
  const [providers, setProviders] = useState([]);
  const [searchByName, setSearchByName] = useState("");
  const navigate = useNavigate();

  const loadAllProvider = async () => {
    try {
      const result = await ApiService.getAllProvider();
      if (result.statusCode === 200) {
        setProviders(result.providerList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadAllProvider();
  }, []);

  const handleDeleteProviderById = async (providerId) => {
    try {
      const result = await ApiService.deleteProviderById(providerId);
      if (result.statusCode === 200) {
        loadAllProvider();
        toast.success("Xoá provider thành công");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handlSearchProviderByNameContaining = async (providerName) => {
    try {
      const result = await ApiService.findProviderByNameContaining(
        providerName
      );
      if (result.statusCode === 200) {
        setProviders(result.providerList);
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
        <div className="grid grid-cols-3 gap-x-5 p-2 bg-white border-[1px] border-gray-300 rounded-md">
          <div className="flex flex-col p-2">
            <label htmlFor="" className="mb-2 text-[16px] font-roboto">
              Tên nhà cung cấp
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
                  handlSearchProviderByNameContaining(searchByName)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black cursor-pointer"
              >
                <IoSearch size={20} />
              </button>
            </div>
          </div>
          <div className="flex gap-x-4 items-end p-2">
            <button
              className="text-[17px] font-roboto px-6 py-[9px] bg-blue-500 text-white rounded-md cursor-pointer"
              onClick={() => loadAllProvider()}
            >
              RESET
            </button>
          </div>
        </div>
        <div className="mt-3 p-2 bg-white border-[1px] border-gray-300 rounded-md">
          <div className="flex justify-end mt-2">
            <button
              className="px-7 py-[5px] text-[16px] font-roboto bg-[#13BA94] text-white rounded-md hover:opacity-70 cursor-pointer"
              onClick={() => navigate("/admin/providers/addProvider")}
            >
              THÊM
            </button>
          </div>
          <div className="mt-3">
            <table className="min-w-full border-[1px] border-gray-300">
              <thead className="border-[1px] border-gray-300">
                <tr className="bg-[#EEF2F7] text-left text-gray-700 text-[15px] font-roboto">
                  <th className="px-3 py-2 border">ID</th>
                  <th className="px-3 py-2 border">Tên nhà cung cấp</th>
                  <th className="px-3 py-2 border">Số điện thoại</th>
                  <th className="px-3 py-2 border">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {providers.map((provider) => (
                  <tr key={provider.id} className="font-roboto">
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      {provider.id}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      <div className="flex gap-x-3 items-center">
                        <img
                          src={`/provider/${provider.image}`}
                          alt={provider.name}
                          className="w-[45px] h-[45px] object-cover rounded-2xl cursor-pointer"
                        />
                        <span>{provider.name}</span>
                      </div>
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      {provider.numberPhone}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      <div className="flex items-center justify-between">
                        <FaEye
                          className="text-blue-500 cursor-pointer"
                          onClick={() =>
                            navigate(`/admin/providers/${provider.id}`)
                          }
                        />
                        <FaPencilAlt
                          className="text-yellow-500 cursor-pointer"
                          onClick={() =>
                            navigate(
                              `/admin/providers/updateProvider/${provider.id}`
                            )
                          }
                        />
                        <FaTrashAlt
                          className="text-red-500 cursor-pointer"
                          //   onClick={() => {
                          //     setShowModalDeleteProduct(true);
                          //     setSelectedProductIdToDelete(product.id);
                          //   }}
                          onClick={() => handleDeleteProviderById(provider.id)}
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

export default AdminProviderPage;
