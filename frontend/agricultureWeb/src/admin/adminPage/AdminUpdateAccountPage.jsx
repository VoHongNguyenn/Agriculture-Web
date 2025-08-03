import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ApiService from "../../service/ApiService";
import { toast, ToastContainer } from "react-toastify";

const AdminUpdateAccountPage = () => {
  const [updateAccount, setUpdateAccount] = useState({
    name: "",
    userName: "",
    email: "",
    avatar: "",
    role: "",
    phoneNumber: "",
    // password: "",
    address: {
      addressDetail: "",
      village: "",
      district: "",
      province: "",
    },
  });
  const { id } = useParams();
  const navigate = useNavigate();

  //   console.log(updateAccount);

  const loadAccountById = async (id) => {
    try {
      const result = await ApiService.getAccountById(id);
      if (result.statusCode === 200) {
        setUpdateAccount(result.account);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadAccountById(id);
  }, [id]);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUpdateAccount((prev) => {
        return { ...prev, avatar: file.name };
      });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (["province", "district", "village", "addressDetail"].includes(name)) {
      setUpdateAccount((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [name]: value,
        },
      }));
    } else {
      setUpdateAccount((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleUpdateAccount = async (e) => {
    e.preventDefault();
    try {
      const result = await ApiService.updateAccount(id, updateAccount);
      if (result.statusCode === 200) {
        navigate("/admin/accounts");
        toast.success("Cập nhật thành công.");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div>
        <h2 className="text-[18px] font-semibold">Cập nhật tài khoản</h2>
        <div className="p-3 flex gap-x-3 bg-white border-[1px] border-gray-200 rounded-md mt-5">
          <div className="w-[60%]">
            <form onSubmit={handleUpdateAccount} method="post">
              <div className="flex gap-x-3 items-end w-full mt-3">
                <label htmlFor="" className="text-[18px] font-roboto w-[200px]">
                  Họ tên
                </label>
                <input
                  name="name"
                  id="name"
                  type="text"
                  className="flex-1 border-[1px] border-gray-300 rounded-md px-2 py-[4px]"
                  value={updateAccount.name}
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
                  value={updateAccount.userName}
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
                  value={updateAccount.email}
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
                  value={updateAccount.phoneNumber}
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
                  value={updateAccount.address.province}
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
                  value={updateAccount.address.district}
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
                  value={updateAccount.address.village}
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
                  value={updateAccount.address.addressDetail}
                  onChange={handleInputChange}
                />
              </div>
              <div className="my-5">
                <button
                  type="submit"
                  className="px-8 py-2 text-[18px] font-bold bg-[#13BA94] text-white rounded-md cursor-pointer"
                >
                  UPDATE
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
                    updateAccount.avatar !== ""
                      ? `/accounts/${updateAccount.avatar}`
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

export default AdminUpdateAccountPage;
