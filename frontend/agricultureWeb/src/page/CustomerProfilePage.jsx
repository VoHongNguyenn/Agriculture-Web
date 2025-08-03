import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { MdAccountBox, MdEditSquare } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaFileInvoiceDollar } from "react-icons/fa6";
import ApiService from "../service/ApiService";
import { toast, ToastContainer } from "react-toastify";
import { fetchLoggedInAccount } from "../redux/AuthSlice";
import { formatDate } from "../utils/formatDate";
import { formatCurrency } from "../utils/formatCurrency";

const CustomerProfilePage = () => {
  const loggedInAccount = useSelector((state) => state.auth.loggedInAccount);
  const [selectedTab, setSelectedTab] = useState("infor");
  const [updateAccount, setUpdateAccount] = useState({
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
  const dispatch = useDispatch();
  const [changePassordRequest, setChangePasswordRequest] = useState([
    { currentPassword: "", newPassword: "", confirmPassword: "" },
  ]);
  const [orderBills, setOrderBills] = useState([]);
  const navigate = useNavigate();

  // console.log(loggedInAccount);
  // console.log(orderBills);

  useEffect(() => {
    if (loggedInAccount) {
      setUpdateAccount(loggedInAccount);
    }
  }, [loggedInAccount]); // chỉ chạy khi loggedInAccount có giá trị (redux load xong)

  // update account

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUpdateAccount((prev) => {
        return { ...prev, avatar: file.name };
      });
    }
  };

  const handleUpdateAccountInputChange = (e) => {
    const { name, value } = e.target;
    // setUpdateAccount((prev) => ({ ...prev, [name]: value }));

    // Nếu field là địa chỉ (province, district, village,...)
    if (["province", "district", "village", "addressDetail"].includes(name)) {
      setUpdateAccount((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [name]: value,
        },
      }));
    } else {
      // Trường bình thường
      setUpdateAccount((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleUpdateAccount = async (e) => {
    e.preventDefault();
    try {
      const data = {
        name: updateAccount.name,
        userName: updateAccount.userName,
        email: updateAccount.email,
        avatar: updateAccount.avatar,
        phoneNumber: updateAccount.phoneNumber,
        role: updateAccount.role,
        address: {
          addressDetail: updateAccount.address.addressDetail,
          village: updateAccount.address.village,
          district: updateAccount.address.district,
          province: updateAccount.address.province,
        },
      };
      const result = await ApiService.updateAccount(updateAccount.id, data);
      // console.log(result);

      if (result.statusCode === 200) {
        toast.success("Cập nhật thành công");
        dispatch(fetchLoggedInAccount());
      }
    } catch (error) {
      console.log(error);
    }
  };

  // change password

  const handleUpdatePasswordInputChange = (e) => {
    const { name, value } = e.target;
    setChangePasswordRequest((prev) => ({ ...prev, [name]: value }));
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      if (
        changePassordRequest.newPassword !==
        changePassordRequest.confirmPassword
      ) {
        toast.error("Mật khẩu không khớp");
        return;
      } else {
        const data = {
          currentPassword: changePassordRequest.currentPassword,
          newPassword: changePassordRequest.newPassword,
        };
        const result = await ApiService.changePassword(
          loggedInAccount.id,
          data
        );
        if (result.statusCode == 200) {
          toast.success("Thay đổi mật khẩu thành công");
        } else if (result.statusCode === 401) {
          toast.error("Mật khẩu không đúng");
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  // lịch sử mua hàng

  const getOrderBillByCustomerId = async (customerId) => {
    try {
      const result = await ApiService.getOrderBillByCustomerId(customerId);
      if (result.statusCode === 200) {
        setOrderBills(result.orderBillList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="max-w-screen-xl mx-auto min-h-[580px]">
        <div className="flex items-center gap-x-3 text-[18px] font-semibold">
          <Link to={"/"}>Trang chủ</Link>
          <p>/</p>
          <p>Thông tin khách hàng</p>
        </div>
        <div className="flex gap-x-3 mt-10">
          {/* THANH SIDEBAR */}
          <div className="w-[30%] h-[360px] border-[1px] border-gray-200 rounded-md shadow-md p-3">
            <div className="flex flex-col items-center">
              {/* Ảnh đại diện */}
              <img
                src={`/accounts/${loggedInAccount.avatar}`}
                alt={loggedInAccount.name}
                className="w-28 h-28 object-cover rounded-full"
              />
              <div className="mt-3 mb-3"></div>
            </div>
            <div className="mt-2 ">
              <div
                className={`flex items-center gap-x-3 px-2 py-[6px] my-2 cursor-pointer  ${
                  selectedTab === "infor"
                    ? "bg-[#308E87] text-white"
                    : "hover:bg-gray-100"
                }`}
                onClick={() => setSelectedTab("infor")}
              >
                <MdAccountBox className="text-[20px]" />
                <h2 className="text-[18px] font-roboto">Thông tin chi tiết</h2>
              </div>
              <div
                className={`flex items-center gap-x-3 px-2 py-[6px] my-2 cursor-pointer  ${
                  selectedTab === "editProfile"
                    ? "bg-[#308E87] text-white"
                    : "hover:bg-gray-100"
                }`}
                onClick={() => setSelectedTab("editProfile")}
              >
                <MdEditSquare className="text-[20px]" />
                <h2 className="text-[18px] font-roboto">Chỉnh sửa hồ sơ</h2>
              </div>
              <div
                className={`flex items-center gap-x-3 px-2 py-[6px] my-2 cursor-pointer  ${
                  selectedTab === "changePassword"
                    ? "bg-[#308E87] text-white"
                    : "hover:bg-gray-100"
                }`}
                onClick={() => setSelectedTab("changePassword")}
              >
                <RiLockPasswordFill className="text-[20px]" />
                <h2 className="text-[18px] font-roboto">Đổi mật khẩu</h2>
              </div>
              <div
                className={`flex items-center gap-x-3 px-2 py-[6px] my-2 cursor-pointer  ${
                  selectedTab === "historyOrder"
                    ? "bg-[#308E87] text-white"
                    : "hover:bg-gray-100"
                }`}
                onClick={() => {
                  setSelectedTab("historyOrder");
                  getOrderBillByCustomerId(loggedInAccount.id);
                }}
              >
                <FaFileInvoiceDollar className="text-[20px]" />
                <h2 className="text-[18px] font-roboto">Lịch sử mua hàng</h2>
              </div>
            </div>
          </div>
          {/* NỘ DUNG BÊN PHẢI */}
          <div className="w-[70%] border-[1px] border-gray-200 rounded-md p-3">
            {selectedTab === "infor" && (
              <div className="w-full">
                <h2 className="text-[20px] font-semibold">
                  Thông tin khách hàng
                </h2>
                <div className="grid grid-cols-2 gap-x-3 mb-3">
                  <div className="mt-4">
                    <h2 className="text-[17px] font-sans">Họ tên</h2>
                    <p className="text-[17px] font-roboto">
                      {loggedInAccount.name}
                    </p>
                  </div>
                  <div className="mt-4">
                    <h2 className="text-[17px] font-sans">Username</h2>
                    <p className="text-[17px] font-roboto">
                      {loggedInAccount.userName}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-x-3 mb-3">
                  <div className="mt-4">
                    <h2 className="text-[17px] font-sans">Email</h2>
                    <p className="text-[17px] font-roboto">
                      {loggedInAccount.email}
                    </p>
                  </div>
                  <div className="mt-4">
                    <h2 className="text-[17px] font-sans">Số điện thoại</h2>
                    <p className="text-[17px] font-roboto">
                      {loggedInAccount.phoneNumber}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-x-3 mb-3">
                  <div className="mt-4">
                    <h2 className="text-[17px] font-sans">Địa chỉ</h2>
                    <p className="text-[17px] font-roboto">
                      {loggedInAccount.address.addressDetail +
                        ", " +
                        loggedInAccount.address.village +
                        ", " +
                        loggedInAccount.address.district +
                        ", " +
                        loggedInAccount.address.province}
                    </p>
                  </div>
                </div>
              </div>
            )}
            {selectedTab === "editProfile" && (
              <div className="w-full">
                <h2 className="text-[20px] font-semibold">
                  Cập nhật thông tin
                </h2>
                <div className="flex gap-x-3 mt-4">
                  <div className="w-[70%]">
                    <form onSubmit={handleUpdateAccount}>
                      <div className="mb-4 flex items-center">
                        <label
                          className="w-[180px] text-[17px] font-roboto"
                          htmlFor="name"
                        >
                          Họ tên
                        </label>
                        <input
                          type="text"
                          name="name"
                          id="name"
                          className="flex-1 py-[4px] px-2 border-[1px] border-gray-300 rounded-md text-[17px] font-roboto"
                          value={updateAccount.name}
                          onChange={handleUpdateAccountInputChange}
                        />
                      </div>
                      <div className="mb-4 flex items-center">
                        <label
                          className="w-[180px] text-[17px] font-roboto"
                          htmlFor="name"
                        >
                          User name
                        </label>
                        <input
                          type="text"
                          name="userName"
                          id="userName"
                          value={updateAccount.userName}
                          className="flex-1 py-[4px] px-2 border-[1px] border-gray-300 rounded-md text-[17px] font-roboto"
                          onChange={handleUpdateAccountInputChange}
                        />
                      </div>
                      <div className="mb-4 flex items-center">
                        <label
                          className="w-[180px] text-[17px] font-roboto"
                          htmlFor="name"
                        >
                          Email
                        </label>
                        <input
                          type="text"
                          name="email"
                          id="email"
                          value={updateAccount.email}
                          onChange={handleUpdateAccountInputChange}
                          className="flex-1 py-[4px] px-2 border-[1px] border-gray-300 rounded-md text-[17px] font-roboto"
                        />
                      </div>
                      <div className="mb-4 flex items-center">
                        <label
                          className="w-[180px] text-[17px] font-roboto"
                          htmlFor="name"
                        >
                          Số điện thoại
                        </label>
                        <input
                          type="text"
                          name="phoneNumber"
                          id="phoneNumber"
                          value={updateAccount.phoneNumber}
                          onChange={handleUpdateAccountInputChange}
                          className="flex-1 py-[4px] px-2 border-[1px] border-gray-300 rounded-md text-[17px] font-roboto"
                        />
                      </div>
                      <div className="mb-4 flex items-center">
                        <label
                          className="w-[180px] text-[17px] font-roboto"
                          htmlFor="name"
                        >
                          Tỉnh
                        </label>
                        <input
                          type="text"
                          name="province"
                          id="province"
                          value={updateAccount.address.province}
                          onChange={handleUpdateAccountInputChange}
                          className="flex-1 py-[4px] px-2 border-[1px] border-gray-300 rounded-md text-[17px] font-roboto"
                        />
                      </div>
                      <div className="mb-4 flex items-center">
                        <label
                          className="w-[180px] text-[17px] font-roboto"
                          htmlFor="name"
                        >
                          Huyện
                        </label>
                        <input
                          type="text"
                          name="district"
                          id="district"
                          value={updateAccount.address.district}
                          onChange={handleUpdateAccountInputChange}
                          className="flex-1 py-[4px] px-2 border-[1px] border-gray-300 rounded-md text-[17px] font-roboto"
                        />
                      </div>
                      <div className="mb-4 flex items-center">
                        <label
                          className="w-[180px] text-[17px] font-roboto"
                          htmlFor="name"
                        >
                          Xã
                        </label>
                        <input
                          type="text"
                          name="village"
                          id="village"
                          value={updateAccount.address.village}
                          onChange={handleUpdateAccountInputChange}
                          className="flex-1 py-[4px] px-2 border-[1px] border-gray-300 rounded-md text-[17px] font-roboto"
                        />
                      </div>
                      <div className="mb-4 flex items-center">
                        <label
                          className="w-[180px] text-[17px] font-roboto"
                          htmlFor="name"
                        >
                          Địa chỉ cụ thể
                        </label>
                        <input
                          type="text"
                          name="addressDetail"
                          id="addressDetail"
                          value={updateAccount.address.addressDetail}
                          onChange={handleUpdateAccountInputChange}
                          className="flex-1 py-[4px] px-2 border-[1px] border-gray-300 rounded-md text-[17px] font-roboto"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-8 py-[4px] bg-[#2abc79] text-white text-[20px] font-semibold rounded-md cursor-pointer"
                        onClick={handleUpdateAccount}
                      >
                        SAVE
                      </button>
                    </form>
                  </div>
                  <div className="w-[30%]">
                    <img
                      src={`/accounts/${updateAccount.avatar}`}
                      alt={updateAccount.name}
                      className="w-full h-[300px] object-cover border-[1px] border-gray-200 rounded-md"
                    />
                    {/* input file */}
                    <input
                      type="file"
                      id="avatar"
                      name="avatar"
                      className="hidden"
                      onChange={handleAvatarChange}
                    />

                    {/* label giả làm nút bấm */}
                    <label
                      htmlFor="avatar"
                      className="inline-block mt-3 px-4 py-2 bg-[#2abc79] text-white font-roboto rounded cursor-pointer hover:opacity-75 transition duration-200"
                    >
                      Chọn ảnh
                    </label>
                  </div>
                </div>
              </div>
            )}
            {selectedTab === "changePassword" && (
              <div>
                <h2 className="text-[20px] font-semibold mb-5">Đổi mật khẩu</h2>
                <div className="w-[70%]">
                  <form onSubmit={handleChangePassword}>
                    <div className="mb-4 flex items-center">
                      <label
                        className="w-[180px] text-[17px] font-roboto"
                        htmlFor="currentPassword"
                      >
                        Mật khẩu hiện tại
                      </label>
                      <input
                        type="password"
                        name="currentPassword"
                        id="currentPassword"
                        className="flex-1 py-[4px] px-2 border-[1px] border-gray-300 rounded-md text-[17px] font-roboto"
                        value={changePassordRequest.currentPassword}
                        onChange={handleUpdatePasswordInputChange}
                      />
                    </div>
                    <div className="mb-4 flex items-center">
                      <label
                        className="w-[180px] text-[17px] font-roboto"
                        htmlFor="newPassword"
                      >
                        Mật khẩu mới
                      </label>
                      <input
                        type="password"
                        name="newPassword"
                        id="newPassword"
                        className="flex-1 py-[4px] px-2 border-[1px] border-gray-300 rounded-md text-[17px] font-roboto"
                        value={changePassordRequest.newPassword}
                        onChange={handleUpdatePasswordInputChange}
                      />
                    </div>
                    <div className="mb-4 flex items-center">
                      <label
                        className="w-[180px] text-[17px] font-roboto"
                        htmlFor="confirmPassword"
                      >
                        Nhập lại mật khẩu
                      </label>
                      <input
                        type="password"
                        name="confirmPassword"
                        id="confirmPassword"
                        className="flex-1 py-[4px] px-2 border-[1px] border-gray-300 rounded-md text-[17px] font-roboto"
                        value={changePassordRequest.confirmPassword}
                        onChange={handleUpdatePasswordInputChange}
                      />
                    </div>
                    <div typeof="subbmit" className="mt-5">
                      <button className="px-5 py-[4px] rounded-md bg-[#009999] text-white text-[20px] font-semibold cursor-pointer hover:opacity-75">
                        SAVE
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
            {selectedTab === "historyOrder" && (
              <div>
                <h2 className="text-[20px] font-semibold">Lịch sử mua hàng</h2>
                <div className="mt-5">
                  {orderBills.length <= 0 ? (
                    <h2 className="text-[20px] font-semibold">
                      Chưa có hoá đơn mua hàng nào
                    </h2>
                  ) : (
                    <div className="w-full">
                      <table className="min-w-full border-[1px] border-gray-300">
                        <thead className="bg-[#EEF2F7] text-left text-gray-800 uppercase text-sm font-roboto">
                          <tr>
                            <th className="p-3 border">Mã đơn hàng</th>
                            <th className="p-3 border">Thời gian</th>
                            <th className="p-3 border">Tổng tiền</th>
                            <th className="p-3 border">Trạng thái</th>
                            <th className="p-3 border">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {orderBills.map((orderBill) => (
                            <tr key={orderBill.id}>
                              <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                                {orderBill.id}
                              </td>
                              <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                                {formatDate(orderBill.createAt)}
                              </td>
                              <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                                {formatCurrency(orderBill.totalPrice)}
                              </td>
                              <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                                {orderBill.status}
                              </td>
                              <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                                <button
                                  className="cursor-pointer px-3 py-[4px]"
                                  onClick={() =>
                                    navigate(
                                      `/customerOrderBill/${orderBill.id}`
                                    )
                                  }
                                >
                                  Xem chi tiết
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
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

export default CustomerProfilePage;
