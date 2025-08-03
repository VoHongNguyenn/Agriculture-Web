import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ApiService from "../../service/ApiService";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDate } from "../../utils/formatDate";

const AdminOrderBillDetailPage = () => {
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

  const loadOrderBillById = async (id) => {
    try {
      const result = await ApiService.getOrderBillByIdPlusOrderBillItems(id);
      console.log(result);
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

  if (!orderBill) {
    return <p>Đang tải hóa đơn...</p>;
  }
  return (
    <div>
      <div>
        <div className="my-2">
          <h2 className="text-[17px] font-roboto">Hoá đơn bán hàng</h2>
        </div>
        <div className="mt-5 min-h-[500px] bg-white p-2 border-[1px] border-gray-300 rounded-xl">
          <div className="grid grid-cols-3 gap-x-4">
            <div>
              {/* Thông tin hoá đơn */}
              <div className="flex gap-x-3">
                <h2 className="text-[17px] font-roboto w-[150px]">
                  Mã hoá đơn
                </h2>
                <p className="text-[17px] font-roboto flex-1">{orderBill.id}</p>
              </div>
              <div className="flex gap-x-3 mt-[10px]">
                <h2 className="text-[17px] font-roboto w-[150px]">Thời gian</h2>
                <p className="text-[17px] font-roboto flex-1">
                  {formatDate(orderBill.createAt)}
                </p>
              </div>
              <div className="flex gap-x-3 mt-[10px]">
                <h2 className="text-[17px] font-roboto w-[150px]">
                  Trạng thái
                </h2>
                <p className="text-[17px] font-roboto flex-1">
                  {orderBill.status}
                </p>
              </div>
              <div className="flex gap-x-3 mt-[10px]">
                <h2 className="text-[17px] font-roboto w-[150px]">Tổng tiền</h2>
                <p className="text-[17px] font-semibold text-red-500 flex-1">
                  {formatCurrency(orderBill.totalPrice)}
                </p>
              </div>
            </div>
            <div className="flex gap-x-2">
              {/* Nhân viên phụ trách */}
              <div className="w-[30%]">
                <img
                  src={`/accounts/${orderBill.staffAvatar}`}
                  alt={orderBill.staffName}
                  className="w-full h-32 object-cover rounded-md"
                />
              </div>
              <div className="w-[70%]">
                <div className="flex flex-col">
                  <h2 className="text-[17px] font-roboto w-[120px]">
                    Mã nhân viên
                  </h2>
                  <p className="text-[17px] font-semibold flex-1">
                    {orderBill.staffId}
                  </p>
                </div>
                <div className="flex flex-col mt-[10px]">
                  <h2 className="text-[17px] font-roboto w-[120px]">
                    Tên nhân viên
                  </h2>
                  <p className="text-[17px] font-roboto flex-1">
                    {orderBill.staffName}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-x-2">
              {/* Khách hành */}
              <div className="w-[30%]">
                <img
                  src={`/accounts/${orderBill.customerAvatar}`}
                  alt={orderBill.staffName}
                  className="w-full h-32 object-cover rounded-md"
                />
              </div>
              <div className="w-[70%]">
                <div className="flex flex-col">
                  <h2 className="text-[17px] font-roboto w-[120px]">
                    Mã khách hàng
                  </h2>
                  <p className="text-[17px] font-semibold flex-1">
                    {orderBill.customerId}
                  </p>
                </div>
                <div className="flex flex-col mt-[10px]">
                  <h2 className="text-[17px] font-roboto w-[120px]">
                    Tên khách hàng
                  </h2>
                  <p className="text-[17px] font-roboto flex-1">
                    {orderBill.customerName}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8">
            <div className="bg-white rounded-md mt-3 px-3 py-3">
              <table className="min-w-full border-[1px] border-gray-300 border-collapse">
                <thead className="border-[1px] border-gray-300">
                  <tr className="bg-[#EEF2F7] text-left text-gray-800 text-sm">
                    <th className="p-3 border">Sản phẩm</th>
                    <th className="p-3 border">Số lượng</th>
                    <th className="p-3 border">Giá bán</th>
                    <th className="p-3 border">Đơn vị</th>
                  </tr>
                </thead>
                <tbody>
                  {orderBill.orderBillItemDTOList.map((orderBillItem) => (
                    <tr key={orderBillItem.id}>
                      <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto text-[16px]">
                        <div className="flex gap-x-3 items-center">
                          <img
                            src={`/products/${orderBillItem.productImage}`}
                            alt={orderBillItem.productName}
                            className="w-[40px] h-[40px] object-cover rounded-md"
                          />
                          <span>{orderBillItem.productName}</span>
                        </div>
                      </td>
                      <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto text-[16px]">
                        {orderBillItem.quantity}
                      </td>
                      <td className="text-[16px] border-[1px] border-gray-300 px-2 py-[5px] font-roboto">
                        {formatCurrency(orderBillItem.salePriceOfProduct)}
                      </td>
                      <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto text-[16px]">
                        {orderBillItem.productUnit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOrderBillDetailPage;
