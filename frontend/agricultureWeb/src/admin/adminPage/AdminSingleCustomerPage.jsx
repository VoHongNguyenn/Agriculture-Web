import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ApiService from "../../service/ApiService";

const AdminSingleCustomerPage = () => {
  const [customer, setCustomer] = useState({
    id: 0,
    name: "",
    userName: "",
    email: "",
    avatar: "",
    role: "",
    phoneNumber: "",
    address: {
      addressDetail: "",
      village: "",
      district: "",
      province: "",
    },
  });
  const { id } = useParams();

  // console.log(customer);

  const loadCustomerById = async (customerId) => {
    try {
      const result = await ApiService.getAccountById(customerId);
      if (result.statusCode === 200) {
        setCustomer(result.account);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadCustomerById(id);
  }, [id]);

  return (
    <div>
      <div>
        <h2 className="text-[18px] font-roboto">Thông tin khách hàng</h2>
        <div className="flex gap-x-5 min-h-[550px] bg-white border-[1px] border-gray-300 rounded-md p-2 mt-2">
          <div className="w-[60%] p-2">
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">
                Mã khách hàng
              </h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-200">
                {customer.id}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">
                Tên khách hàng
              </h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {customer.name}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">User name</h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {customer.userName}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Email</h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {customer.email}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Phân quyền</h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {customer.role}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">
                Số điện thoại
              </h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {customer.phoneNumber}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Tỉnh</h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {customer.address.province}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Huyện</h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {customer.address.district}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Xã</h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {customer.address.village}
              </p>
            </div>
          </div>
          <div className="w-[40%] p-2">
            <img
              src={`/accounts/${customer.avatar}`}
              alt={customer.name}
              className="w-full h-[450px] object-cover border-[1px] border-gray-300 rounded-xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSingleCustomerPage;
