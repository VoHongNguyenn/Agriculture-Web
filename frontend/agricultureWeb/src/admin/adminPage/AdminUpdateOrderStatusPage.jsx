import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ApiService from "../../service/ApiService";
import { formatDate } from "../../utils/formatDate";
import { formatCurrency } from "../../utils/formatCurrency";
import { useSelector } from "react-redux";

const AdminUpdateOrderStatusPage = () => {
  const loggedInAdminAccount = useSelector(
    (state) => state.admin.loggedInAdminAccount
  );
  const [orderBill, setOrderBill] = useState({
    id: 0,
    status: "",
    totalPrice: 0,
    createAt: "",
    customerId: 0,
    customerName: "",
    customerAvatar: "",
    staffId: 0,
    staffName: "",
    staffAvatar: "",
    orderBillItemDTOList: [],
  });
  const { id } = useParams();
  const navigate = useNavigate();

  const loadOrderBillById = async (id) => {
    try {
      const result = await ApiService.getOrderBillByIdPlusOrderBillItems(id);
      if (result.statusCode === 200) {
        setOrderBill(result.orderBill);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadOrderBillById(id);
  }, [id]);

  // console.log(orderBill);

  const handleInputChangeStatusOrderBill = (e) => {
    const { name, value } = e.target;
    setOrderBill((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateOrderBillStatus = async () => {
    try {
      const updateOrderBillStatusRequest = {
        orderBillId: orderBill.id,
        status: orderBill.status,
        staffId: loggedInAdminAccount.id,
      };
      const result = await ApiService.updateOrderBillStatus(
        updateOrderBillStatusRequest
      );
      if (result.statusCode === 200) {
        navigate("/admin/orderBills");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div>
        <h2 className="font-roboto text-[18px]">Hoá đơn bán hàng</h2>
        <div className="flex gap-x-5 min-h-[550px] bg-white border-[1px] border-gray-300 rounded-md p-2 mt-2">
          <div className="w-1/2">
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Mã hoá đơn</h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {orderBill.id}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Thời gian</h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {formatDate(orderBill.createAt)}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Tổng tiền</h2>
              <p className="flex-1 text-[17px] font-roboto text-red-500 bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {formatCurrency(orderBill.totalPrice)}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">
                Mã khách hàng
              </h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {orderBill.customerId}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">
                Tên khách hàng
              </h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {orderBill.customerName}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">
                Mã nhân viên phụ trách
              </h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {orderBill.staffId}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">
                Tên nhân viên
              </h2>
              <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {orderBill.staffName}
              </p>
            </div>
            <div className="flex gap-x-2 w-full items-end mb-3">
              <h2 className="text-[17px] font-roboto w-[200px]">Trạng thái</h2>
              {/* <p className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300">
                {orderBill.status}
              </p> */}
              <select
                name="status"
                id="status"
                value={orderBill.status}
                className="flex-1 text-[17px] font-roboto bg-[#f9fafb] px-2 py-[4px] rounded-md border-[1px] border-gray-300"
                onChange={handleInputChangeStatusOrderBill}
              >
                <option value="PENDING">PENDING</option>
                <option value="CONFIRMED">CONFIRMED</option>
                <option value="SHIPPED">SHIPPED</option>
                <option value="SUCCESS">SUCCESS</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>
            </div>
            <div className="mt-3">
              <button
                className="px-8 py-2 text-[18px] font-bold bg-[#13BA94] text-white rounded-md cursor-pointer"
                onClick={handleUpdateOrderBillStatus}
              >
                CẬP NHẬT
              </button>
            </div>
          </div>
          <div className="w-1/2">
            {orderBill.orderBillItemDTOList != null &&
              orderBill.orderBillItemDTOList.map((orderBillItem) => (
                <div
                  key={orderBillItem.id}
                  className="flex gap-x-2 justify-between mb-4 pb-2 font-roboto min-h-[70px] border-b-[1px] border-gray-300"
                >
                  <div className="flex gap-x-2 w-1/2">
                    <img
                      src={`/products/${orderBillItem.productImage}`}
                      alt={orderBillItem.productName}
                      className="w-16 h-16 object-cover rounded-xl border-[1px] border-gray-200"
                    />
                    <div>
                      <span>{orderBillItem.productName}</span>
                    </div>
                  </div>
                  <p className="w-1/4">
                    {formatCurrency(orderBillItem.salePriceOfProduct)}
                  </p>
                  <div className="w-1/4 flex flex-col gap-y-5">
                    <p>
                      Số lượng : <span>{orderBillItem.quantity}</span>
                    </p>
                    <p>
                      Đơn vị : <span>{orderBillItem.productUnit}</span>
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUpdateOrderStatusPage;
