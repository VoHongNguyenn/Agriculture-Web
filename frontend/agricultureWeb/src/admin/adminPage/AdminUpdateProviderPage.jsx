import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ApiService from "../../service/ApiService";
import { FaCloudUploadAlt } from "react-icons/fa";
import { toast } from "react-toastify";

const AdminUpdateProviderPage = () => {
  const [updateProvider, setUpdateProvider] = useState({
    id: 0,
    name: "",
    image: "",
    numberPhone: "",
    address: "",
  });
  const { id } = useParams();
  const navigate = useNavigate();

  const loadProviderById = async (providerId) => {
    try {
      const result = await ApiService.getProviderById(providerId);
      if (result.statusCode === 200) {
        setUpdateProvider(result.provider);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadProviderById(id);
  }, [id]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUpdateProvider((prev) => {
        return { ...prev, image: file.name };
      });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUpdateProvider((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateProvider = async (e) => {
    e.preventDefault();
    try {
      const data = {
        name: updateProvider.name,
        image: updateProvider.image,
        numberPhone: updateProvider.numberPhone,
        address: updateProvider.address,
      };
      const result = await ApiService.updateProviderById(
        updateProvider.id,
        data
      );
      if (result.statusCode === 200) {
        navigate("/admin/providers");
        toast.success("Cập nhật nhà cung cấp thành công");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div>
        <h2 className="text-[18px] font-roboto">Cập nhật nhà cung cấp</h2>
        <div className="flex gap-x-5 mt-3 min-h-[500px] bg-white border-[1px] border-gray-300 p-2 rounded-md">
          <div className="w-[60%]">
            <form action="" onSubmit={handleUpdateProvider}>
              <div className="flex gap-x-3 items-end mb-4">
                <label
                  htmlFor="productName"
                  className="text-[16px] font-roboto w-[200px]"
                >
                  Mã nhà cung cấp
                </label>
                <p className="flex-1 text-[17px] font-roboto bg-[#e3e6ea] px-2 py-[4px] rounded-md border-[1px] border-gray-200">
                  {updateProvider.id}
                </p>
              </div>
              <div className="flex gap-x-3 items-end mb-4">
                <label
                  htmlFor="productName"
                  className="text-[16px] font-roboto w-[200px]"
                >
                  Tên nhà cung cấp
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={updateProvider.name}
                  className="flex-1 px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex gap-x-3 items-end mb-4">
                <label
                  htmlFor="productName"
                  className="text-[16px] font-roboto w-[200px]"
                >
                  Số điện thoại
                </label>
                <input
                  type="text"
                  name="numberPhone"
                  id="numberPhone"
                  value={updateProvider.numberPhone}
                  className="flex-1 px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex gap-x-3 items-end mb-4">
                <label
                  htmlFor="productName"
                  className="text-[16px] font-roboto w-[200px]"
                >
                  Địa chỉ
                </label>
                <input
                  type="text"
                  name="address"
                  id="address"
                  value={updateProvider.address}
                  className="flex-1 px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                  onChange={handleInputChange}
                />
              </div>
              <div className="mt-5">
                <button
                  type="submit"
                  className="bg-[#13BA94] px-5 py-2 rounded-md text-white font-bold cursor-pointer"
                >
                  CẬP NHẬT
                </button>
              </div>
            </form>
          </div>
          <div className="w-[40%]">
            <h2 className="text-[17px] font-semibold">Ảnh đại diện</h2>
            <p className="text-gray-500 text-md mb-3">Choose a account.</p>
            <label
              htmlFor="file-upload"
              className="border-2 border-dashed border-gray-300 rounded-lg p-10 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500"
            >
              {updateProvider.image ? (
                <div>
                  <img
                    src={`/provider/${updateProvider.image}`}
                    alt="Preview"
                    className="w-36 h-36 object-cover rounded-md"
                  />
                  <p className="text-gray-500">Drop your image here, or</p>
                  <span className="text-blue-500">Click to browse</span>
                </div>
              ) : (
                <>
                  <FaCloudUploadAlt className="text-gray-400 text-4xl mb-2" />
                  <p className="text-gray-500">Drop your image here, or</p>
                  <span className="text-blue-500 underline">
                    Click to browse
                  </span>
                </>
              )}
            </label>
            <input
              id="file-upload"
              type="file"
              accept="image/jpeg, image/png"
              className="hidden"
              onChange={handleImageChange}
            />
            <p className="text-gray-600 text-[17px] mt-3">
              Image formats: .jpg, .jpeg, .png, preferred size: 1:1, file size
              max: 1024kb.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUpdateProviderPage;
