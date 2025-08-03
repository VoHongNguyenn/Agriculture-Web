import React, { useEffect, useState } from "react";
import ApiService from "../../service/ApiService";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDate } from "../../utils/formatDate";
import { FaEye, FaPencilAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const AdminOrderBillPage = () => {
  const [orderBills, setOrderBills] = useState([]);
  const [startDay, setStartDay] = useState("");
  const [endDay, setEndDay] = useState("");
  const navigate = useNavigate();

  const loadOrderBills = async () => {
    try {
      const result = await ApiService.getAllOrderBill();
      if (result.statusCode === 200) {
        setOrderBills(result.orderBillList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadOrderBills();
  }, []);

  const formatStartDateToDDMMYYYY = (dateStr) => {
    const [year, month, day] = dateStr.split("-");
    return `${day}/${month}/${year} 00:00`;
  };

  const formatEndDateToDDMMYYYY = (dateStr) => {
    const [year, month, day] = dateStr.split("-");
    return `${day}/${month}/${year} 23:59`;
  };

  const handleFindOrderBillByDateRange = async (startDay, endDay) => {
    try {
      const formatStartDay = formatStartDateToDDMMYYYY(startDay);
      const formatEndDay = formatEndDateToDDMMYYYY(endDay);
      const result = await ApiService.findOrderBillByDate(
        formatStartDay,
        formatEndDay
      );
      if (result.statusCode === 200) {
        setOrderBills(result.orderBillList);
      }
    } catch (error) {
      console.log(error);
      toast.error("Không có hoá đơn càn tìm");
    }
  };

  const handleResetOrderBillList = () => {
    loadOrderBills();
    setStartDay("");
    setEndDay("");
  };

  return (
    <div>
      <div>
        {/* TÌM KIẾM */}
        <div className="grid grid-cols-3 gap-x-4 mt-[5px] p-3 border-[1px] border-gray-300 rounded-xl bg-white">
          <div className="flex flex-col">
            <label htmlFor="" className="mb-2 text-[17px] font-roboto">
              Từ ngày
            </label>
            <div className="relative flex">
              <input
                type="date"
                className="border-[1px] border-gray-300 py-[8px] pl-3 pr-10 w-full focus:border-gray-500 focus:outline-none rounded-md"
                value={startDay}
                name="searchByNameContaining"
                id="searchByNameContaining"
                placeholder="Search..."
                onChange={(e) => setStartDay(e.target.value)}
              />
              {/* <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer" /> */}
            </div>
          </div>
          <div className="flex flex-col">
            <label htmlFor="" className="mb-2 text-[17px] font-roboto">
              Đến ngày
            </label>
            <div className="relative flex">
              <input
                type="date"
                className="border-[1px] border-gray-300 py-[8px] pl-3 pr-10 w-full focus:border-gray-500 focus:outline-none rounded-md"
                value={endDay}
                name="searchByNameContaining"
                id="searchByNameContaining"
                placeholder="Search..."
                onChange={(e) => setEndDay(e.target.value)}
              />
              {/* <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer" /> */}
            </div>
          </div>
          <div className="flex gap-x-4 items-end">
            <button
              className="text-[17px] font-roboto px-6 py-[9px] bg-blue-500 text-white rounded-md cursor-pointer"
              onClick={() => handleFindOrderBillByDateRange(startDay, endDay)}
            >
              SEARCH
            </button>
            <button
              className="text-[17px] font-roboto px-6 py-[9px] bg-orange-500 text-white rounded-md cursor-pointer"
              onClick={handleResetOrderBillList}
            >
              RESET
            </button>
          </div>
        </div>
        {/* DANH SÁCH ORDER BILL */}
        <div className="p-[5px]">
          <div className="bg-white border-[1px] border-gray-300 rounded-md mt-2 px-3 py-3">
            <table className="min-w-full border-[1px] border-gray-300 border-collapse">
              <thead className="border-[1px] border-gray-300">
                <tr className="bg-[#EEF2F7] text-left text-gray-800 text-sm">
                  <th className="p-3 border">Mã hoá đơn</th>
                  {/* <th className="p-3 border">Tên khách hàng</th> */}
                  <th className="p-3 border">Nhân viên phụ trách</th>
                  <th className="p-3 border">Tổng tiền</th>
                  <th className="p-3 border">Thời gian</th>
                  <th className="p-3 border">Trạng thái</th>
                  <th className="p-3 border">Action</th>
                  {/* <th className="p-3 border">Status</th>
              <th className="p-3 border">Action</th> */}
                </tr>
              </thead>
              <tbody>
                {orderBills.map((orderBill) => (
                  <tr key={orderBill.id}>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto text-[16px]">
                      {orderBill.id}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto text-[16px]">
                      <div className="flex gap-x-3 items-center">
                        <img
                          src={`/accounts/${orderBill.staffAvatar}`}
                          alt={orderBill.staffName}
                          className="w-[35px] h-[35px] object-cover rounded-full"
                        />
                        <span>{orderBill.staffName}</span>
                      </div>
                    </td>
                    <td className="text-[16px] border-[1px] border-gray-300 px-2 py-[5px] text-red-500 font-semibold">
                      {formatCurrency(orderBill.totalPrice)}
                    </td>
                    <td className="text-[16px] font-roboto border-[1px] border-gray-300 px-2 py-[5px]">
                      {formatDate(orderBill.createAt)}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] w-[180px]">
                      <span
                        className={`flex w-full justify-center px-3 py-1 rounded-lg text-sm font-semibold 
      ${
        orderBill.status === "SUCCESS"
          ? "bg-green-500 text-white"
          : orderBill.status === "CONFIRMED"
          ? "bg-yellow-500 text-white"
          : orderBill.status === "CANCELLED"
          ? "bg-red-500 text-white"
          : orderBill.status === "PENDING"
          ? "bg-blue-500 text-white"
          : orderBill.status === "SHIPPED"
          ? "bg-purple-500 text-white"
          : "bg-gray-100 text-gray-600"
      }`}
                      >
                        {orderBill.status}
                      </span>

                      {/* <select
                        value={orderBill.status}
                        onChange={(e) =>
                          handleStatusChange(orderBill.id, e.target.value)
                        }
                        className={`w-full px-3 py-1 rounded-lg text-[16px] font-roboto text-white ${
                          orderBill.status === "SUCCESS"
                            ? "bg-green-500"
                            : orderBill.status === "CONFIRMED"
                            ? "bg-yellow-500"
                            : orderBill.status === "CANCELLED"
                            ? "bg-red-500"
                            : orderBill.status === "PENDING"
                            ? "bg-blue-500"
                            : orderBill.status === "SHIPPED"
                            ? "bg-purple-500"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        <option
                          value="SUCCESS"
                          className="bg-green-500 text-white"
                        >
                          SUCCESS
                        </option>
                        <option
                          value="CONFIRMED"
                          className="bg-yellow-500 text-white"
                        >
                          CONFIRMED
                        </option>
                        <option
                          value="CANCELLED"
                          className="bg-red-500 text-white"
                        >
                          CANCELLED
                        </option>
                        <option
                          value="PENDING"
                          className="bg-blue-500 text-white"
                        >
                          PENDING
                        </option>
                        <option
                          value="SHIPPED"
                          className="bg-purple-500 text-white"
                        >
                          SHIPPED
                        </option>
                      </select> */}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] ">
                      <div className="flex gap-x-3 items-center justify-between">
                        <FaEye
                          className="cursor-pointer text-blue-500 hover:text-blue-700 text-[18px]"
                          onClick={() =>
                            navigate(`/admin/orderBills/${orderBill.id}`)
                          }
                        />
                        {/* <span>Chi tiết</span> */}
                        <FaPencilAlt
                          className="text-yellow-500 cursor-pointer"
                          onClick={() =>
                            navigate(
                              `/admin/orderBills/updateStatusOrderBill/${orderBill.id}`
                            )
                          }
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

export default AdminOrderBillPage;
