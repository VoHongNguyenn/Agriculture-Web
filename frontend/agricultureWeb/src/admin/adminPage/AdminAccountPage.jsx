import React, { useEffect, useState } from "react";
import { IoSearch } from "react-icons/io5";
import ApiService from "../../service/ApiService";
import { FaEye, FaPencilAlt, FaTrashAlt } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AdminAccountPage = () => {
  const [accounts, setAccounts] = useState([]);
  const [searchByName, setSearchByName] = useState("");
  const navigate = useNavigate();

  const loadAccounts = async () => {
    try {
      const result = await ApiService.getAllAccount();
      // console.log(result);
      if (result.statusCode === 200) {
        setAccounts(result.accountList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  const handleSetSearchByNameInputChange = (e) => {
    const data = e.target.value;
    setSearchByName(data);
  };

  const handleSearchAccountByNameContaining = async () => {
    try {
      if (!searchByName) {
        toast.error("Nhập tên cần tìm");
      } else {
        const result = await ApiService.findAccountByNameContaining(
          searchByName
        );
        if (result.statusCode === 200) {
          setAccounts(result.accountList);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearchAccountByRole = async (role) => {
    try {
      if (role === "ALL") {
        loadAccounts();
        return;
      }
      const result = await ApiService.findAccountByRole(role);
      if (result.statusCode === 200) {
        setAccounts(result.accountList);
      }
    } catch (error) {
      console.log(error);
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong!");
      }
    }
  };

  const handleDeleteAccountById = async (accountId) => {
    try {
      const result = await ApiService.deleteAccountById(accountId);
      if (result.statusCode === 200) {
        loadAccounts();
        toast.success("Xoá tài khoản thành công");
      }
    } catch (error) {
      console.log(error);
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong!");
      }
    }
  };

  return (
    <div>
      <div>
        <div className="grid grid-cols-3 gap-x-5 gap-y-3 border-[1px] border-gray-300 px-3 py-3 bg-white rounded-md">
          <div className="flex flex-col">
            <label htmlFor="" className="text-[16px] font-roboto">
              Tìm theo tên
            </label>
            <div className="relative w-full max-w-md mt-2">
              <input
                type="search"
                name="searchByName"
                placeholder="Tìm kiếm..."
                className="w-full px-4 pr-10 py-2 border-[1px] border-gray-300 rounded-md text-[16px] font-roboto"
                // onKeyDown={(e) => {
                //   if (e.key === "Enter") onSearch();
                // }}
                value={searchByName}
                onChange={handleSetSearchByNameInputChange}
              />
              <button
                type="button"
                onClick={handleSearchAccountByNameContaining}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black cursor-pointer"
              >
                <IoSearch size={20} />
              </button>
            </div>
          </div>
          <div className="flex flex-col ">
            <label htmlFor="" className="text-[16px] font-roboto">
              Chức vụ
            </label>
            <select
              name="searchByRole"
              id="role"
              className="mt-2 px-4 py-2 border-[1px] border-gray-300 rounded-md text-[16px] font-roboto"
              onChange={(e) => handleSearchAccountByRole(e.target.value)}
            >
              <option value="ALL">ALL</option>
              <option value="ADMIN">ADMIN</option>
              <option value="STAFF">STAFF</option>
              <option value="CUSTOMER">CUSTOMER</option>
            </select>
          </div>
        </div>
        <div className="bg-white border-[1px] border-gray-300 mt-3 p-3 rounded-md">
          <div className="flex justify-end mt-2 mb-5">
            <button
              className="px-7 py-[5px] text-[18px] font-semibold bg-[#13BA94] text-white rounded-md hover:opacity-70 cursor-pointer"
              onClick={() => navigate("/admin/accounts/addAccount")}
            >
              ADD
            </button>
          </div>
          <div>
            <table className="min-w-full border-[1px] border-gray-300">
              <thead className="border-[1px] border-gray-300">
                <tr className="bg-[#EEF2F7] text-left text-gray-700 text-[16px] font-roboto">
                  <th className="px-3 py-2 border">ID</th>
                  <th className="px-3 py-2 border">Name</th>
                  <th className="px-3 py-2 border">UserName</th>
                  <th className="px-3 py-2 border">Email</th>
                  <th className="px-3 py-2 border">Role</th>
                  <th className="px-3 py-2 border">Action</th>
                  {/* <th className="p-3 border">Status</th>
              <th className="p-3 border">Action</th> */}
                </tr>
              </thead>
              <tbody>
                {accounts.map((account) => {
                  return (
                    <tr key={account.id} className="font-roboto">
                      <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                        {account.id}
                      </td>
                      <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                        <div className="flex gap-x-3 items-center">
                          <img
                            src={`/accounts/${account.avatar}`}
                            alt={account.name}
                            className="w-[40px] h-[40px] object-cover rounded-full"
                          />
                          <span>{account.name}</span>
                        </div>
                      </td>
                      <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                        {account.userName}
                      </td>
                      <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                        {account.email}
                      </td>
                      <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                        {account.role}
                      </td>
                      <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                        <div className="flex items-center justify-between">
                          <FaEye
                            className="text-blue-500 cursor-pointer"
                            onClick={() =>
                              navigate(`/admin/accounts/${account.id}`)
                            }
                          />
                          <FaPencilAlt
                            className="text-yellow-500 cursor-pointer"
                            onClick={() =>
                              navigate(
                                `/admin/accounts/updateAccount/${account.id}`
                              )
                            }
                          />
                          <FaTrashAlt
                            className="text-red-500 cursor-pointer"
                            onClick={() => handleDeleteAccountById(account.id)}
                          />
                        </div>
                      </td>
                    </tr>
                  );
                })}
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

export default AdminAccountPage;
