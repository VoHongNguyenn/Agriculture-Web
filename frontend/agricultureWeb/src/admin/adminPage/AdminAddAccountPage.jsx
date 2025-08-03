import React, { useState } from "react";
import ApiService from "../../service/ApiService";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const AdminAddAccountPage = () => {
  const [account, setAccount] = useState({
    name: "",
    userName: "",
    email: "",
    avatar: "",
    role: "",
    phoneNumber: "",
    password: "",
    address: {
      addressDetail: "",
      village: "",
      district: "",
      province: "",
    },
  });
  const navigate = useNavigate();

  // console.log(account);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAccount((prev) => {
        return { ...prev, avatar: file.name };
      });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (["province", "district", "village", "addressDetail"].includes(name)) {
      // nếu đây là những trường trong address
      setAccount((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [name]: value,
        },
      }));
    } else {
      setAccount((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleAddAccount = async (e) => {
    e.preventDefault();
    try {
      const createAccountRequest = {
        accountEntity: {
          name: account.name,
          userName: account.userName,
          email: account.email,
          avatar: account.avatar,
          role: account.role,
          phoneNumber: account.phoneNumber,
          password: account.password,
        },
        addressEntity: account.address,
      };
      const result = await ApiService.addAccount(createAccountRequest);
      if (result.statusCode === 200) {
        navigate("/admin/accounts");
        toast.success("Thêm tài khoản thành công");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div>
        <h2 className="text-[18px] font-semibold">Thêm tài khoản</h2>
        <div className="p-3 flex gap-x-3 bg-white border-[1px] border-gray-200 rounded-md mt-5">
          <div className="w-[60%]">
            <form onSubmit={handleAddAccount} method="post">
              <div className="flex gap-x-3 items-end w-full mt-3">
                <label htmlFor="" className="text-[18px] font-roboto w-[200px]">
                  Họ tên
                </label>
                <input
                  name="name"
                  id="name"
                  type="text"
                  className="flex-1 border-[1px] border-gray-300 rounded-md px-2 py-[4px]"
                  value={account.name}
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex gap-x-3 items-end w-full mt-3">
                <label htmlFor="" className="text-[18px] font-roboto w-[200px]">
                  User name
                </label>
                <input
                  type="text"
                  name="userName"
                  id="userName"
                  className="flex-1 border-[1px] border-gray-300 rounded-md px-2 py-[4px]"
                  value={account.userName}
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex gap-x-3 items-end w-full mt-3">
                <label htmlFor="" className="text-[18px] font-roboto w-[200px]">
                  Email
                </label>
                <input
                  type="text"
                  name="email"
                  id="email"
                  className="flex-1 border-[1px] border-gray-300 rounded-md px-2 py-[4px]"
                  value={account.email}
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex gap-x-3 items-end w-full mt-3">
                <label htmlFor="" className="text-[18px] font-roboto w-[200px]">
                  Mật khẩu
                </label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  className="flex-1 border-[1px] border-gray-300 rounded-md px-2 py-[4px]"
                  value={account.password}
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex gap-x-3 items-end w-full mt-3">
                <label htmlFor="" className="text-[18px] font-roboto w-[200px]">
                  Số điện thoại
                </label>
                <input
                  type="text"
                  name="phoneNumber"
                  id="phoneNumber"
                  className="flex-1 border-[1px] border-gray-300 rounded-md px-2 py-[4px]"
                  value={account.phoneNumber}
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex gap-x-3 items-end w-full mt-3">
                <label htmlFor="" className="text-[18px] font-roboto w-[200px]">
                  Phân quyền
                </label>
                <select
                  name="role"
                  id="role"
                  className="flex-1 border-[1px] border-gray-300 rounded-md px-2 py-[4px]"
                  onChange={handleInputChange}
                >
                  <option value="ADMIN">ADMIN</option>
                  <option value="STAFF">STAFF</option>
                </select>
              </div>

              <div className="flex gap-x-3 items-end w-full mt-3">
                <label htmlFor="" className="text-[18px] font-roboto w-[200px]">
                  Tỉnh
                </label>
                <input
                  type="text"
                  name="province"
                  id="province"
                  className="flex-1 border-[1px] border-gray-300 rounded-md px-2 py-[4px]"
                  value={account.address.province}
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex gap-x-3 items-end w-full mt-3">
                <label htmlFor="" className="text-[18px] font-roboto w-[200px]">
                  Huyện (Quận)
                </label>
                <input
                  type="text"
                  name="district"
                  id="district"
                  className="flex-1 border-[1px] border-gray-300 rounded-md px-2 py-[4px]"
                  value={account.address.district}
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex gap-x-3 items-end w-full mt-3">
                <label htmlFor="" className="text-[18px] font-roboto w-[200px]">
                  Xã (Phường)
                </label>
                <input
                  type="text"
                  name="village"
                  id="village"
                  className="flex-1 border-[1px] border-gray-300 rounded-md px-2 py-[4px]"
                  value={account.address.village}
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex gap-x-3 items-end w-full mt-3">
                <label htmlFor="" className="text-[18px] font-roboto w-[200px]">
                  Địa chỉ chi tiết
                </label>
                <input
                  type="text"
                  name="addressDetail"
                  id="addressDetail"
                  className="flex-1 border-[1px] border-gray-300 rounded-md px-2 py-[4px]"
                  value={account.address.addressDetail}
                  onChange={handleInputChange}
                />
              </div>
              <div className="my-5">
                <button
                  type="submit"
                  className="px-8 py-2 text-[18px] font-bold bg-[#13BA94] text-white rounded-md cursor-pointer"
                >
                  ADD
                </button>
              </div>
            </form>
          </div>
          <div className="w-[40%]">
            <div className="flex flex-col items-center gap-4">
              {/* Avatar preview */}
              <div className="w-48 h-48 rounded-full overflow-hidden border border-gray-300">
                <img
                  src={
                    account.avatar !== ""
                      ? `/accounts/${account.avatar}`
                      : "/accounts/defaultAccount.png"
                  }
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* File input */}
              <input
                type="file"
                name="avatar"
                id="avatar"
                accept="image/*"
                // onChange={handleAvatarChange}
                className="file:px-4 file:py-2 file:bg-[#13BA94] file:text-white file:rounded-md file:border-none"
                onChange={handleAvatarChange}
              />
            </div>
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

export default AdminAddAccountPage;
