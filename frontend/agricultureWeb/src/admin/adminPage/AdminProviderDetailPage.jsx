import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ApiService from "../../service/ApiService";

const AdminProviderDetailPage = () => {
  const [provider, setProvider] = useState({});
  const { id } = useParams();

  const loadProviderById = async (providerId) => {
    try {
      const result = await ApiService.getProviderById(providerId);
      if (result.statusCode === 200) {
        setProvider(result.provider);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadProviderById(id);
  }, [id]);

  return (
    <div>
      <div>
        <h2 className="text-[18px] font-roboto">Thông tin nhà cung cấp</h2>
        <div className="mt-2 flex gap-x-8 min-h-[500px] bg-white border-[1px] border-gray-300 rounded-md p-3">
          <div className="w-[70%]">
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">
                Mã nhà cung cấp
              </h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-200">
                {provider.id}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">
                Tên nhà cung cấp
              </h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-200">
                {provider.name}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">
                Số điện thoại
              </h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-200">
                {provider.numberPhone}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Địa chỉ</h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-200">
                {provider.address}
              </p>
            </div>
          </div>
          <div className="w-[30%]">
            <img
              src={`/provider/${provider.image}`}
              alt={provider.name}
              className="ư-full h-[300px] object-cover border-[1px] border-gray-300 rounded-md"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProviderDetailPage;
