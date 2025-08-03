import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdAccountBox, MdOutlineRemoveRedEye } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaCloudUploadAlt, FaRegEyeSlash } from "react-icons/fa";
import ApiService from "../../service/ApiService";
import { toast, ToastContainer } from "react-toastify";
import { fetchLoggedInAdminAccount } from "../../redux/AdminSlice";

const AdminProfilePage = () => {
  const loggedInAdminAccount = useSelector(
    (state) => state.admin.loggedInAdminAccount
  );
  const [selectedTab, setSelectedTab] = useState(0);
  const [updatedAccount, setUpdatedAccount] = useState({
    id: 0,
    name: "",
    userName: "",
    email: "",
    avatar: "",
    role: "",
    numberPhone: "",
    address: {
      addressDetail: "",
      village: "",
      district: "",
      province: "",
    },
  });
  const [changePasswordRequest, setChangePasswordRequest] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const tabs = [
    { id: 0, icon: <MdAccountBox />, title: "Thông tin chi tiết" },
    { id: 1, icon: <FaEdit />, title: "Cập nhật" },
    { id: 2, icon: <RiLockPasswordFill />, title: "Thay đổi mật khẩu" },
  ];
  const dispatch = useDispatch();

  useEffect(() => {
    if (loggedInAdminAccount) {
      setUpdatedAccount(loggedInAdminAccount);
    }
  }, [loggedInAdminAccount]);

  // console.log(loggedInAdminAccount);
  //   console.log(updatedAccount);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUpdatedAccount((prev) => {
        return { ...prev, avatar: file.name };
      });
    }
  };

  const handleInputUpdateAccountChange = (e) => {
    const { name, value } = e.target;

    // Nếu field là địa chỉ (province, district, village,...)
    if (["province", "district", "village", "addressDetail"].includes(name)) {
      setUpdatedAccount((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [name]: value,
        },
      }));
    } else {
      // Trường bình thường
      setUpdatedAccount((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleUpdateAccount = async (e) => {
    e.preventDefault();
    try {
      const data = {
        name: updatedAccount.name,
        userName: updatedAccount.userName,
        email: updatedAccount.email,
        avatar: updatedAccount.avatar,
        phoneNumber: updatedAccount.phoneNumber,
        role: updatedAccount.role,
        address: {
          addressDetail: updatedAccount.address.addressDetail,
          village: updatedAccount.address.village,
          district: updatedAccount.address.district,
          province: updatedAccount.address.province,
        },
      };
      const result = await ApiService.updateAccount(updatedAccount.id, data);
      if (result.statusCode === 200) {
        toast.success("Cập nhật tài khoản thành công.");
        dispatch(fetchLoggedInAdminAccount());
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleChangePasswordInputChange = (e) => {
    const { name, value } = e.target;
    setChangePasswordRequest((prev) => ({ ...prev, [name]: value }));
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      if (
        changePasswordRequest.newPassword !==
        changePasswordRequest.confirmPassword
      ) {
        toast.error("Mật khẩu không khớp");
        return;
      } else {
        const data = {
          currentPassword: changePasswordRequest.currentPassword,
          newPassword: changePasswordRequest.newPassword,
        };
        // console.log(changePasswordRequest);

        const result = await ApiService.changePassword(
          loggedInAdminAccount.id,
          data
        );
        if (result.statusCode === 200) {
          toast.success("Thay đổi mật khẩu thành công");
        } else if (result.statusCode === 401) {
          toast.error("Mật khẩu không đúng");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("Mật khẩu không đúng");
    }
  };

  return (
    <div>
      <div>
        <div className="mb-2">
          <h2 className="text-[18px] font-roboto">Thông tin tài khoản</h2>
        </div>
        <div className="flex gap-x-4 min-h-[550px] bg-white p-3 border-[1px] border-gray-300 rounded-md">
          <div className="w-[30%] p-2 h-[400px] border-r-[1px] border-gray-300">
            <div className="flex gap-x-3">
              <img
                src={`/accounts/${loggedInAdminAccount.avatar}`}
                alt={loggedInAdminAccount.name}
                className="w-28 h-28 object-cover rounded-full"
              />
              <div className="flex-1">
                <h2 className="text-[18px] font-semibold">
                  {loggedInAdminAccount.name}
                </h2>
                <h2 className="text-[17px] font-roboto mt-3 text-gray-600">
                  Chức vụ: <span>{loggedInAdminAccount.role}</span>
                </h2>
              </div>
            </div>
            <div className="mt-5">
              {tabs.map((tab) => (
                <div
                  key={tab.id}
                  className={`flex gap-x-3 items-center cursor-pointer text-[18px] font-roboto p-2 ${
                    selectedTab === tab.id
                      ? "bg-[#13BA94] text-white"
                      : "hover:bg-gray-100"
                  }`}
                  onClick={() => setSelectedTab(tab.id)}
                >
                  <p>{tab.icon}</p>
                  <h2>{tab.title}</h2>
                </div>
              ))}
            </div>
          </div>
          <div className="w-[70%]">
            {selectedTab === 0 && (
              <div className="flex gap-x-3">
                <div className="w-[70%]">
                  <h2 className="mb-4 text-[18px] font-semibold">
                    Thông tin tài khoản
                  </h2>
                  <div className="flex gap-x-3 items-end">
                    <h2 className="w-[150px] text-[17px] font-roboto">
                      Họ tên
                    </h2>
                    <p className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md">
                      {loggedInAdminAccount.name}
                    </p>
                  </div>
                  <div className="flex gap-x-3 items-end mt-3">
                    <h2 className="w-[150px] text-[17px] font-roboto">
                      User name
                    </h2>
                    <p className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md">
                      {loggedInAdminAccount.userName}
                    </p>
                  </div>
                  <div className="flex gap-x-3 items-end mt-3">
                    <h2 className="w-[150px] text-[17px] font-roboto">Email</h2>
                    <p className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md">
                      {loggedInAdminAccount.email}
                    </p>
                  </div>
                  <div className="flex gap-x-3 items-end mt-3">
                    <h2 className="w-[150px] text-[17px] font-roboto">Role</h2>
                    <p className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md">
                      {loggedInAdminAccount.role}
                    </p>
                  </div>
                  <div className="flex gap-x-3 items-end mt-3">
                    <h2 className="w-[150px] text-[17px] font-roboto">
                      Phone number
                    </h2>
                    <p className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md">
                      {loggedInAdminAccount.phoneNumber}
                    </p>
                  </div>
                  <div className="flex gap-x-3 items-end mt-3">
                    <h2 className="w-[150px] text-[17px] font-roboto">
                      Tỉnh, Thành phố
                    </h2>
                    <p className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md">
                      {loggedInAdminAccount.address.province}
                    </p>
                  </div>
                  <div className="flex gap-x-3 items-end mt-3">
                    <h2 className="w-[150px] text-[17px] font-roboto">
                      Huyện, Quận
                    </h2>
                    <p className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md">
                      {loggedInAdminAccount.address.district}
                    </p>
                  </div>
                  <div className="flex gap-x-3 items-end mt-3">
                    <h2 className="w-[150px] text-[17px] font-roboto">
                      Xã, Phường
                    </h2>
                    <p className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md">
                      {loggedInAdminAccount.address.village}
                    </p>
                  </div>
                  <div className="flex gap-x-3 items-end mt-3">
                    <h2 className="w-[150px] text-[17px] font-roboto">
                      Địa chỉ cụ thể
                    </h2>
                    <p className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md">
                      {loggedInAdminAccount.address.addressDetail}
                    </p>
                  </div>
                </div>
                <div className="w-[30%]">
                  <img
                    src={`/accounts/${loggedInAdminAccount.avatar}`}
                    alt={loggedInAdminAccount.name}
                    className="w-full h-[300px] object-cover rounded-xl"
                  />
                </div>
              </div>
            )}
            {selectedTab === 1 && (
              <div className="flex gap-x-3">
                <div className="w-[70%]">
                  <h2 className="mb-4 text-[18px] font-semibold">
                    Cập nhật tài khoản
                  </h2>
                  <form action="" method="post" onSubmit={handleUpdateAccount}>
                    <div className="flex gap-x-3 items-end">
                      <h2 className="w-[150px] text-[17px] font-roboto">
                        Họ tên
                      </h2>
                      <input
                        type="text"
                        className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                        name="name"
                        id="name"
                        value={updatedAccount.name}
                        onChange={handleInputUpdateAccountChange}
                      />
                    </div>
                    <div className="flex gap-x-3 items-end mt-3">
                      <h2 className="w-[150px] text-[17px] font-roboto">
                        User name
                      </h2>
                      <input
                        type="text"
                        className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                        name="userName"
                        id="userName"
                        value={updatedAccount.userName}
                        onChange={handleInputUpdateAccountChange}
                      />
                    </div>
                    <div className="flex gap-x-3 items-end mt-3">
                      <h2 className="w-[150px] text-[17px] font-roboto">
                        Email
                      </h2>
                      <input
                        type="email"
                        className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                        name="email"
                        id="email"
                        value={updatedAccount.email}
                        onChange={handleInputUpdateAccountChange}
                      />
                    </div>
                    <div className="flex gap-x-3 items-end mt-3">
                      <h2 className="w-[150px] text-[17px] font-roboto">
                        Phân quyền
                      </h2>
                      <select
                        name="role"
                        id="role"
                        className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                        value={updatedAccount.role}
                        onChange={handleInputUpdateAccountChange}
                      >
                        <option value="ADMIN">ADMIN</option>
                        <option value="STAFF">STAFF</option>
                      </select>
                    </div>
                    <div className="flex gap-x-3 items-end mt-3">
                      <h2 className="w-[150px] text-[17px] font-roboto">
                        Số điện thoại
                      </h2>
                      <input
                        type="text"
                        className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                        name="phoneNumber"
                        id="phoneNumber"
                        value={updatedAccount.phoneNumber}
                        onChange={handleInputUpdateAccountChange}
                      />
                    </div>
                    <div className="flex gap-x-3 items-end mt-3">
                      <h2 className="w-[150px] text-[17px] font-roboto">
                        Tỉnh, thành phố
                      </h2>
                      <input
                        type="text"
                        className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                        name="province"
                        id="province"
                        value={updatedAccount.address.province}
                        onChange={handleInputUpdateAccountChange}
                      />
                    </div>
                    <div className="flex gap-x-3 items-end mt-3">
                      <h2 className="w-[150px] text-[17px] font-roboto">
                        Huyện, Quận
                      </h2>
                      <input
                        type="text"
                        className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                        name="district"
                        id="district"
                        value={updatedAccount.address.district}
                        onChange={handleInputUpdateAccountChange}
                      />
                    </div>
                    <div className="flex gap-x-3 items-end mt-3">
                      <h2 className="w-[150px] text-[17px] font-roboto">
                        Xã, Phường
                      </h2>
                      <input
                        type="text"
                        className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                        name="village"
                        id="village"
                        value={updatedAccount.address.village}
                        onChange={handleInputUpdateAccountChange}
                      />
                    </div>
                    <div className="flex gap-x-3 items-end mt-3">
                      <h2 className="w-[150px] text-[17px] font-roboto">
                        Địa chỉ cụ thể
                      </h2>
                      <input
                        type="text"
                        className="flex-1 text-[17px] font-roboto px-2 py-[4px] border-[1px] border-gray-300 rounded-md"
                        name="addressDetail"
                        id="addressDetail"
                        value={updatedAccount.address.addressDetail}
                        onChange={handleInputUpdateAccountChange}
                      />
                    </div>
                    <div className="flex gap-x-3 items-end mt-3">
                      <button
                        type="submit"
                        className="px-5 py-2 bg-[#13BA94] text-white rounded-md text-[18px] font-roboto cursor-pointer"
                      >
                        Cập nhật
                      </button>
                    </div>
                  </form>
                </div>
                <div className="w-[30%]">
                  <h2 className="text-[17px] font-semibold">Ảnh đại diện</h2>
                  <p className="text-gray-500 text-md mb-3">
                    Choose a account.
                  </p>
                  <label
                    htmlFor="file-upload"
                    className="border-2 border-dashed border-gray-300 rounded-lg p-10 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500"
                  >
                    {updatedAccount.avatar ? (
                      <div>
                        <img
                          src={`/accounts/${updatedAccount.avatar}`}
                          alt="Preview"
                          className="w-36 h-36 object-cover rounded-md"
                        />
                        <p className="text-gray-500">
                          Drop your image here, or
                        </p>
                        <span className="text-blue-500">Click to browse</span>
                      </div>
                    ) : (
                      <>
                        <FaCloudUploadAlt className="text-gray-400 text-4xl mb-2" />
                        <p className="text-gray-500">
                          Drop your image here, or
                        </p>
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
                    onChange={handleAvatarChange}
                  />
                  <p className="text-gray-600 text-[17px] mt-3">
                    Image formats: .jpg, .jpeg, .png, preferred size: 1:1, file
                    size max: 1024kb.
                  </p>
                </div>
              </div>
            )}
            {selectedTab === 2 && (
              <div>
                <h2 className="mb-4 text-[18px] font-semibold">
                  Thay đổi mật khẩu
                </h2>
                <div className="w-[70%]">
                  <form action="" method="post" onSubmit={handleChangePassword}>
                    <div className="flex gap-x-3 items-end">
                      <h2 className="w-[180px] text-[17px] font-roboto">
                        Mật khẩu hiện tại
                      </h2>
                      <div className="flex-1 relative">
                        <input
                          type={showCurrent ? "text" : "password"}
                          name="currentPassword"
                          id="currentPassword"
                          className="w-full text-[17px] font-roboto px-2 py-[4px] border border-gray-300 rounded-md pr-10"
                          value={changePasswordRequest.currentPassword}
                          onChange={handleChangePasswordInputChange}
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrent(!showCurrent)}
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500"
                        >
                          {showCurrent ? (
                            <MdOutlineRemoveRedEye size={20} />
                          ) : (
                            <FaRegEyeSlash size={20} />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="flex gap-x-3 items-end mt-3">
                      <h2 className="w-[180px] text-[17px] font-roboto">
                        Mật khẩu mới
                      </h2>
                      <div className="flex-1 relative">
                        <input
                          type={showNew ? "text" : "password"}
                          name="newPassword"
                          id="newPassword"
                          className="w-full text-[17px] font-roboto px-2 py-[4px] border border-gray-300 rounded-md pr-10"
                          value={changePasswordRequest.newPassword}
                          onChange={handleChangePasswordInputChange}
                        />
                        <button
                          type="button"
                          onClick={() => setShowNew(!showNew)}
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500"
                        >
                          {showNew ? (
                            <MdOutlineRemoveRedEye size={20} />
                          ) : (
                            <FaRegEyeSlash size={20} />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="flex gap-x-3 items-end mt-3">
                      <h2 className="w-[180px] text-[17px] font-roboto">
                        Nhập lại mật khẩu
                      </h2>
                      <div className="flex-1 relative">
                        <input
                          type={showConfirm ? "text" : "password"}
                          name="confirmPassword"
                          id="confirmPassword"
                          className="w-full text-[17px] font-roboto px-2 py-[4px] border border-gray-300 rounded-md pr-10"
                          value={changePasswordRequest.confirmPassword}
                          onChange={handleChangePasswordInputChange}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirm(!showConfirm)}
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500"
                        >
                          {showConfirm ? (
                            <MdOutlineRemoveRedEye size={20} />
                          ) : (
                            <FaRegEyeSlash size={20} />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="mt-5">
                      <button
                        type="submit"
                        className="px-5 py-2 bg-[#13BA94] text-white rounded-md text-[18px] font-roboto cursor-pointer"
                      >
                        Thay đổi
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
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

export default AdminProfilePage;
