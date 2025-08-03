import React, { useEffect, useState } from "react";
import { IoSearch } from "react-icons/io5";
import ApiService from "../../service/ApiService";
import { FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const AdminCustomerPage = () => {
  const [customers, setCustomers] = useState([]);
  const [searchByName, setSearchByName] = useState("");
  const navigate = useNavigate();

  const loadAllCustomer = async () => {
    try {
      const result = await ApiService.findAccountByRole("CUSTOMER");
      if (result.statusCode === 200) {
        setCustomers(result.accountList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadAllCustomer();
  }, []);

  const handleSearchCustomerByNameContaining = async (name) => {
    try {
      const result = await ApiService.findAccountByNameContaining(name);
      if (result.statusCode === 200) {
        setCustomers(result.accountList);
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
        <div className="grid grid-cols-3 gap-x-5 bg-white border-[1px] border-gray-300 rounded-md p-2 mt-2">
          <div className="flex flex-col p-2">
            <label htmlFor="" className="mb-2 text-[16px] font-roboto">
              Tên khách hàng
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
                  handleSearchCustomerByNameContaining(searchByName)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black cursor-pointer"
              >
                <IoSearch size={20} />
              </button>
            </div>
          </div>
          <div className="flex gap-x-4 items-end p-2">
            <button
              className="text-[17px] font-roboto px-6 py-[9px] bg-orange-500 text-white rounded-md cursor-pointer"
              onClick={() => loadAllCustomer()}
            >
              RESET
            </button>
          </div>
        </div>
        <div className="min-h-[500px] bg-white border-[1px] border-gray-300 rounded-md p-3 mt-3">
          <div>
            <table className="min-w-full border-[1px] border-gray-300">
              <thead className="border-[1px] border-gray-300">
                <tr className="bg-[#EEF2F7] text-left text-gray-700 text-[16px] font-roboto">
                  <th className="px-3 py-2 border">ID</th>
                  <th className="px-3 py-2 border">Họ tên</th>
                  <th className="px-3 py-2 border">UserName</th>
                  <th className="px-3 py-2 border">Email</th>
                  <th className="px-3 py-2 border">Role</th>
                  <th className="px-3 py-2 border">Action</th>
                  {/* <th className="p-3 border">Status</th>
              <th className="p-3 border">Action</th> */}
                </tr>
              </thead>
              <tbody>
                {customers.map((customer) => (
                  <tr key={customer.id}>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto">
                      {customer.id}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto">
                      <div className="flex gap-x-3 items-center">
                        <img
                          src={`/accounts/${customer.avatar}`}
                          alt={customer.name}
                          className="w-[40px] h-[40px] object-cover rounded-full"
                        />
                        <span>{customer.name}</span>
                      </div>
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto">
                      {customer.userName}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto">
                      {customer.email}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto">
                      {customer.role}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      <div className="flex gap-x-3 items-center font-roboto">
                        <FaEye
                          className="cursor-pointer text-blue-500 hover:text-blue-700 text-[18px]"
                          onClick={() =>
                            navigate(`/admin/customers/${customer.id}`)
                          }
                        />
                        <span>Chi tiết</span>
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

export default AdminCustomerPage;
