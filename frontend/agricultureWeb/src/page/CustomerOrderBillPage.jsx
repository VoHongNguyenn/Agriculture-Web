import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ApiService from "../service/ApiService";
import { formatDate } from "../utils/formatDate";
import { formatCurrency } from "../utils/formatCurrency";

const CustomerOrderBillPage = () => {
  const [orderBill, setOrderBill] = useState(null);
  const { id } = useParams();

  //   console.log(id);

  // console.log(orderBill);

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

  if (orderBill === null) {
    return <h2 className="text-[18px] font-semibold">Hoá đơn ko tồn tại</h2>;
  }

  return (
    <div>
      <div className="max-w-screen-xl mx-auto min-h-[550px]">
        <div className="flex gap-x-3 items-center text-[18px] font-semibold">
          <Link to={"/"}>Home</Link>
          <p>/</p>
          <p>Hoá đơn mua hàng</p>
        </div>
        <div className="mt-5">
          <div className="flex gap-x-2">
            <div className="w-1/3">
              <div className="flex gap-x-3">
                <h2 className="w-[150px] text-[18px] font-roboto">
                  Mã hoá đơn
                </h2>
                <span className="flex-1 text-[18px] font-roboto">
                  {orderBill.id}
                </span>
              </div>
              <div className="flex gap-x-3">
                <h2 className="w-[150px] text-[18px] font-roboto">
                  Trạng thái
                </h2>
                <span className="flex-1 text-[18px] font-roboto">
                  {orderBill.status}
                </span>
              </div>
              <div className="flex gap-x-3">
                <h2 className="w-[150px] text-[18px] font-roboto">Ngày tạo</h2>
                <span className="flex-1 text-[18px] font-roboto">
                  {formatDate(orderBill.createAt)}
                </span>
              </div>
              <div className="flex gap-x-3">
                <h2 className="w-[150px] text-[18px] font-roboto">Tổng tiền</h2>
                <span className="flex-1 text-red-600 text-[18px] font-roboto">
                  {formatCurrency(orderBill.totalPrice)}
                </span>
              </div>
            </div>
            <div className="w-2/3">
              <div className="flex gap-x-3">
                <h2 className="w-[150px] text-[18px] font-roboto">
                  Tên khách hàng
                </h2>
                <span className="flex-1 text-[18px] font-roboto">
                  {orderBill.customerName}
                </span>
              </div>
            </div>
          </div>
          <div className="mt-5">
            {/* {orderBill.orderBillItemDTOList.map((orderBillItem) => (
              <div key={orderBillItem.id}></div>
            ))} */}
            <table className="min-w-full border-[1px] border-gray-300">
              <thead className="bg-[#EEF2F7] text-left text-gray-800 uppercase text-sm font-roboto">
                <tr>
                  <th className="px-3 py-[8px] border-[1px] border-gray-300">
                    Tên sản phẩm
                  </th>
                  <th className="px-3 py-[8px] border-[1px] border-gray-300">
                    Giá bán
                  </th>
                  <th className="px-3 py-[8px] border-[1px] border-gray-300">
                    Số lượng
                  </th>
                  <th className="px-3 py-[8px] border-[1px] border-gray-300">
                    Đơn vị
                  </th>
                  {/* <th className="px-3 py-[8px] border-[1px] border-gray-300">
                    Action
                  </th> */}
                </tr>
              </thead>
              <tbody>
                {orderBill.orderBillItemDTOList.map((orderBillItem) => (
                  <tr key={orderBillItem.id}>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      <div className="flex gap-x-2 items-center">
                        <img
                          src={`../products/${orderBillItem.productImage}`}
                          alt={orderBillItem.productName}
                          className="w-16 h-16 object-cover rounded-full border-[1px] border-gray-200"
                        />
                        <p>{orderBillItem.productName}</p>
                      </div>
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      {formatCurrency(orderBillItem.salePriceOfProduct)}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
                      {orderBillItem.quantity}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px]">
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
  );
};

export default CustomerOrderBillPage;
