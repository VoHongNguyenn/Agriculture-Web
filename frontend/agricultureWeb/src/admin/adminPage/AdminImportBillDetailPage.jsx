import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ApiService from "../../service/ApiService";
import { formatDate } from "../../utils/formatDate";
import { formatCurrency } from "../../utils/formatCurrency";

const AdminImportBillDetailPage = () => {
  const [importBill, setImportBill] = useState({
    id: 0,
    totalPrice: 0,
    createAt: "",
    accountInChargeId: 0,
    accountInChargeName: "",
    accountInChargeAvatar: "",
    providerId: 0,
    providerName: "",
    providerAvatar: "",
    importBillItemDTOList: [],
  });
  const { id } = useParams();

  const loadImportBillById = async (importBillId) => {
    try {
      const result = await ApiService.getImportBillById(importBillId);
      setImportBill(result.importBill);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadImportBillById(id);
  }, []);

  return (
    <div>
      <div>
        <h2 className="text-[17px] font-semibold">Hoá đơn nhập hàng</h2>
        <div className="mt-3 p-2 min-h-[500px] bg-white border-[1px] border-gray-300 rounded-md">
          {/* THÔNG TIN */}
          <div className="grid grid-cols-3 gap-x-4">
            <div>
              <div className="flex gap-x-3">
                <h2 className="text-[17px] font-roboto w-[150px]">
                  Mã hoá đơn
                </h2>
                <p className="text-[17px] font-roboto flex-1">
                  {importBill.id}
                </p>
              </div>
              <div className="flex gap-x-3 mt-[10px]">
                <h2 className="text-[17px] font-roboto w-[150px]">Thời gian</h2>
                <p className="text-[17px] font-roboto flex-1">
                  {formatDate(importBill.createAt)}
                </p>
              </div>
              {/* <div className="flex gap-x-3 mt-[10px]">
                <h2 className="text-[17px] font-roboto w-[150px]">
                  Trạng thái
                </h2>
                <p className="text-[17px] font-roboto flex-1">
                  {orderBill.status}
                </p>
              </div> */}
              <div className="flex gap-x-3 mt-[10px]">
                <h2 className="text-[17px] font-roboto w-[150px]">Tổng tiền</h2>
                <p className="text-[17px] font-semibold text-red-500 flex-1">
                  {formatCurrency(importBill.totalPrice)}
                </p>
              </div>
            </div>
            <div className="flex gap-x-2">
              {/* Nhân viên phụ trách */}
              <div className="w-[30%]">
                <img
                  src={`/accounts/${importBill.accountInChargeAvatar}`}
                  alt={importBill.accountInChargeName}
                  className="w-full h-32 object-cover rounded-md"
                />
              </div>
              <div className="w-[70%]">
                <div className="flex flex-col">
                  <h2 className="text-[17px] font-roboto w-[120px]">
                    Mã nhân viên
                  </h2>
                  <p className="text-[17px] font-semibold flex-1">
                    {importBill.accountInChargeId}
                  </p>
                </div>
                <div className="flex flex-col mt-[10px]">
                  <h2 className="text-[17px] font-roboto w-[120px]">
                    Tên nhân viên
                  </h2>
                  <p className="text-[17px] font-roboto flex-1">
                    {importBill.accountInChargeName}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-x-2">
              {/* Nhà cung cấp */}
              <div className="w-[30%]">
                <img
                  src={`/provider/${importBill.providerAvatar}`}
                  alt={importBill.providerName}
                  className="w-full h-32 object-cover rounded-md border-[1px] border-gray-200"
                />
              </div>
              <div className="w-[70%]">
                <div className="flex flex-col">
                  <h2 className="text-[17px] font-roboto w-[150px]">
                    Mã nhà cung cấp
                  </h2>
                  <p className="text-[17px] font-semibold flex-1">
                    {importBill.providerId}
                  </p>
                </div>
                <div className="flex flex-col mt-[10px]">
                  <h2 className="text-[17px] font-roboto w-[150px]">
                    Tên nhà cung cấp
                  </h2>
                  <p className="text-[17px] font-roboto flex-1">
                    {importBill.providerName}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* DANH SÁCH IMPORT BILL ITEM */}
          <div className="mt-10">
            <table className="min-w-full border-[1px] border-gray-300 border-collapse">
              <thead className="border-[1px] border-gray-300">
                <tr className="bg-[#EEF2F7] text-left text-gray-800 text-sm">
                  <th className="p-3 border">Sản phẩm</th>
                  <th className="p-3 border">Số lượng</th>
                  <th className="p-3 border">Giá nhập</th>
                  <th className="p-3 border">Đơn vị</th>
                </tr>
              </thead>
              <tbody>
                {importBill.importBillItemDTOList.map((importBillItem) => (
                  <tr key={importBillItem.id}>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto text-[16px]">
                      <div className="flex gap-x-3 items-center">
                        <img
                          src={`/products/${importBillItem.productImage}`}
                          alt={importBillItem.productName}
                          className="w-[40px] h-[40px] object-cover rounded-md"
                        />
                        <span>{importBillItem.productName}</span>
                      </div>
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto text-[16px]">
                      {importBillItem.quantity}
                    </td>
                    <td className="text-[16px] border-[1px] border-gray-300 px-2 py-[5px] font-roboto">
                      {formatCurrency(importBillItem.importPrice)}
                    </td>
                    <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto text-[16px]">
                      {importBillItem.productUnit}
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

export default AdminImportBillDetailPage;
