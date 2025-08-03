import React, { useEffect, useState } from "react";
import ApiService from "../../service/ApiService";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDate } from "../../utils/formatDate";
import { FaEye } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const AdminImportBillPage = () => {
  const [importBills, setImportBills] = useState([]);
  const [startDay, setStartDay] = useState("");
  const [endDay, setEndDay] = useState("");
  const navigate = useNavigate();

  const loadImportBills = async () => {
    try {
      const result = await ApiService.getAllImportBill();
      if (result.statusCode === 200) {
        setImportBills(result.importBillList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadImportBills();
  }, []);

  const formatStartDateToDDMMYYYY = (dateStr) => {
    const [year, month, day] = dateStr.split("-");
    return `${day}/${month}/${year} 00:00`;
  };

  const formatEndDateToDDMMYYYY = (dateStr) => {
    const [year, month, day] = dateStr.split("-");
    return `${day}/${month}/${year} 23:59`;
  };

  const handleFindImportBillByDateRange = async (startDay, endDay) => {
    try {
      const formatStartDay = formatStartDateToDDMMYYYY(startDay);
      const formatEndDay = formatEndDateToDDMMYYYY(endDay);
      const result = await ApiService.findImportBillByDateRange(
        formatStartDay,
        formatEndDay
      );
      if (result.statusCode === 200) {
        setImportBills(result.importBillList);
      }
    } catch (error) {
      console.log(error);
      toast.error("Không có hoá đơn cần tìm");
    }
  };

  const handleResetImportBillList = () => {
    loadImportBills();
    setStartDay("");
    setEndDay("");
  };

  return (
    <div>
      <div>
        {/* TÌM KIẾM */}
        <div className="grid grid-cols-3 gap-x-4 mt-2 mb-3 p-3 border-[1px] border-gray-300 rounded-xl bg-white">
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
              onClick={() => handleFindImportBillByDateRange(startDay, endDay)}
            >
              SEARCH
            </button>
            <button
              className="text-[17px] font-roboto px-6 py-[9px] bg-orange-500 text-white rounded-md cursor-pointer"
              onClick={handleResetImportBillList}
            >
              RESET
            </button>
          </div>
        </div>
        {/* DANH SÁCH IMPORTBILL*/}
        <div className="bg-white min-h-[500px] border-[1px] border-gray-300 rounded-md p-3">
          <div className="flex justify-end items-center">
            <button
              className="px-5 py-2 bg-[#13BA94] text-white text-[17px] font-semibold rounded-md cursor-pointer"
              onClick={() => navigate("/admin/importBills/addImportBill")}
            >
              THÊM
            </button>
          </div>
          <div className=" p-2 mt-3">
            {/* <div className="px-3 py-3"> */}
            <table className="min-w-full border-[1px] border-gray-300 border-collapse">
              <thead className="border-[1px] border-gray-300">
                <tr className="bg-[#EEF2F7] text-left text-gray-800 text-sm">
                  <th className="p-3 border">Mã hoá đơn</th>
                  <th className="p-3 border">Nhân viên phụ trách</th>
                  <th className="p-3 border">Tổng tiền</th>
                  <th className="p-3 border">Thời gian</th>
                  {/* <th className="p-3 border">Trạng thái</th> */}
                  <th className="p-3 border">Action</th>
                </tr>
              </thead>
              <tbody>
                {importBills.map((importBill) => (
                  <tr key={importBill.id}>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto text-[16px]">
                      {importBill.id}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto text-[16px]">
                      <div className="flex gap-x-3 items-center">
                        <img
                          src={`/accounts/${importBill.accountInChargeAvatar}`}
                          alt={importBill.accountInChargeName}
                          className="w-[35px] h-[35px] object-cover rounded-full"
                        />
                        <span>{importBill.accountInChargeName}</span>
                      </div>
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto text-[16px] text-red-500">
                      {formatCurrency(importBill.totalPrice)}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto text-[16px]">
                      {formatDate(importBill.createAt)}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      <div className="flex gap-x-3 items-center">
                        <FaEye
                          className="cursor-pointer text-blue-500 hover:text-blue-700 text-[18px]"
                          onClick={() =>
                            navigate(`/admin/importBills/${importBill.id}`)
                          }
                        />
                        <span>Chi tiết</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {/* </div> */}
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

export default AdminImportBillPage;
