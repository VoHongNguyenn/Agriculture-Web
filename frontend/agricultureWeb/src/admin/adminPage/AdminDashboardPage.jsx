import React, { useEffect, useState } from "react";
import { TbReportMoney } from "react-icons/tb";
import { AiOutlineProduct } from "react-icons/ai";
import { BsFillPersonPlusFill } from "react-icons/bs";
import { FaFileImport } from "react-icons/fa";
import { formatCurrency } from "../../utils/formatCurrency";
import { formatDate } from "../../utils/formatDate";
import { FaEye } from "react-icons/fa";
import ApiService from "../../service/ApiService";
import { useNavigate } from "react-router-dom";
import AdminWeeklyRevenueChart from "../adminComponent/AdminWeeklyRevenueChart";

const AdminDashboardPage = () => {
  const [revenueOfWeek, setRevenueOfWeek] = useState(0);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orderBillToday, setOrderBillToday] = useState([]);
  const [totalCustomerAccount, setTotalCustomerAccount] = useState(0);
  const [totalImportPriceOfWeek, setTotalImportPriceOfWeek] = useState(0);
  const [orderBillOfCurrentWeek, setOrderBillOfCurrentWeek] = useState([]);
  const navigate = useNavigate();

  const loadCustomers = async () => {
    try {
      const result = await ApiService.findAccountByRole("CUSTOMER");
      if (result.statusCode === 200) {
        setCustomers(result.accountList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const loadAllProduct = async () => {
    try {
      const result = await ApiService.getAllProduct();
      if (result.statusCode === 200) {
        setProducts(result.productList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const loadOrderBillToday = async () => {
    try {
      const result = await ApiService.getOrderBillToday();
      if (result.statusCode === 200) {
        setOrderBillToday(result.orderBillList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const loadQuantityCustomerAccount = async () => {
    try {
      const result = await ApiService.countCustomerAccount();
      setTotalCustomerAccount(result);
    } catch (error) {
      console.log();
    }
  };

  const loadRevenueOfWeek = async () => {
    try {
      const result = await ApiService.getTotalRevenueOfWeek();
      setRevenueOfWeek(result);
    } catch (error) {
      console.log(error);
    }
  };

  const loadTotalImportPriceOfWeek = async () => {
    try {
      const result = await ApiService.getTotalImportPriceOfWeek();
      setTotalImportPriceOfWeek(result);
    } catch (error) {
      console.log(error);
    }
  };

  const loadOrderBillOfCurrentWeek = async () => {
    try {
      const result = await ApiService.getOrderBillOfCurrentWeek();
      if (result.statusCode === 200) {
        setOrderBillOfCurrentWeek(result.orderBillList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadCustomers();
    loadAllProduct();
    loadOrderBillToday();
    loadQuantityCustomerAccount();
    loadRevenueOfWeek();
    loadTotalImportPriceOfWeek();
    loadOrderBillOfCurrentWeek();
  }, []);

  return (
    <div>
      <div>
        {/* THỐNG KÊ */}
        <div className="grid grid-cols-4 gap-x-3">
          {/* <div className="bg-white h-[120px] border-[1px] border-gray-300 rounded-md p-3 shadow-xs">
            <div className="flex gap-x-5 items-end justify-between">
              <h2 className="text-red-500 text-[18px] font-semibold">
                Doanh thu
              </h2>
              <div className="bg-red-500 w-[40px] h-[40px] text-white flex justify-center items-center rounded-md">
                <TbReportMoney size={30} />
              </div>
            </div>
            <p className="mt-4 font-[20px] font-roboto">
              {formatCurrency(revenueOfWeek)}
            </p>
          </div> */}
          <div className="bg-gradient-to-r from-red-500 to-[#fa8b8b] h-[120px] border-[1px] border-gray-300 rounded-md p-3 shadow-xs">
            <div className="flex gap-x-5 items-end justify-between">
              <h2 className="text-white text-[18px] font-semibold">
                Doanh thu
              </h2>
              <div className="bg-red-500 w-[40px] h-[40px] text-white flex justify-center items-center rounded-md">
                <TbReportMoney size={30} />
              </div>
            </div>
            <p className="mt-4 text-[20px] font-roboto text-white">
              {formatCurrency(revenueOfWeek)}
            </p>
          </div>
          <div className="bg-gradient-to-r from-blue-500 to-[#7ab5fc] h-[120px] border-[1px] border-gray-300 rounded-md p-3 shadow-xs">
            <div className="flex gap-x-5 items-end justify-between">
              <h2 className="text-white text-[18px] font-semibold">
                Số lượng sản phẩm
              </h2>
              <div className="bg-blue-500 w-[40px] h-[40px] text-white flex justify-center items-center rounded-md">
                <AiOutlineProduct size={30} />
              </div>
            </div>
            <p className="mt-4 text-[20px] font-roboto text-white">
              {products.length}
            </p>
          </div>
          {/* <div className="bg-white h-[120px] border-[1px] border-gray-300 rounded-md p-3 shadow-xs">
            <div className="flex gap-x-5 items-end justify-between">
              <h2 className="text-purple-500 text-[18px] font-semibold">
                Tổng khách hàng
              </h2>
              <div className="bg-purple-500 w-[40px] h-[40px] text-white flex justify-center items-center rounded-md">
                <BsFillPersonPlusFill size={30} />
              </div>
            </div>
            <p className="mt-4 font-[20px] font-roboto">
              {totalCustomerAccount}
            </p>
          </div> */}
          <div className="bg-gradient-to-r from-purple-500 to-purple-400 h-[120px] border-[1px] border-gray-300 rounded-md p-3 shadow-xs">
            <div className="flex gap-x-5 items-end justify-between">
              <h2 className="text-white text-[18px] font-semibold">
                Tổng khách hàng
              </h2>
              <div className="bg-purple-500 w-[40px] h-[40px] text-white flex justify-center items-center rounded-md">
                <BsFillPersonPlusFill size={30} />
              </div>
            </div>
            <p className="mt-4 text-[20px] font-roboto text-white">
              {totalCustomerAccount}
            </p>
          </div>
          {/* <div className="bg-white h-[120px] border-[1px] border-gray-300 rounded-md p-3 shadow-xs">
            <div className="flex gap-x-5 items-end justify-between">
              <h2 className="text-green-500 text-[18px] font-semibold">
                Nhập hàng
              </h2>
              <div className="bg-green-500 w-[40px] h-[40px] text-white flex justify-center items-center rounded-md">
                <FaFileImport size={30} />
              </div>
            </div>
            <p className="mt-4 font-[20px] font-roboto">
              {formatCurrency(totalImportPriceOfWeek)}
            </p>
          </div> */}
          <div className="bg-gradient-to-r from-green-500 to-[#68e796] h-[120px] border-[1px] border-gray-300 rounded-md p-3 shadow-xs">
            <div className="flex gap-x-5 items-end justify-between">
              <h2 className="text-white text-[18px] font-semibold">
                Nhập hàng
              </h2>
              <div className="bg-green-500 w-[40px] h-[40px] text-white flex justify-center items-center rounded-md">
                <FaFileImport size={30} />
              </div>
            </div>
            <p className="mt-4 text-[20px] font-roboto text-white">
              {formatCurrency(totalImportPriceOfWeek)}
            </p>
          </div>
        </div>
        {/*  KHÁCH HÀNG NỔI BẬT VÀ ĐỒ THỊ */}
        <div className="mt-3 flex gap-x-3">
          <div className="w-2/5 bg-white p-3 border-[1px] border-gray-300 rounded-md">
            <h2 className="text-[17px] font-semibold text-gray-700">
              Khách hàng tiêu biểu
            </h2>
            <div>
              <table className="w-full text-sm ">
                <thead>
                  <tr className="border-b font-roboto">
                    <th className="py-2 text-left text-gray-500">Tên</th>
                    {/* <th className="py-2 text-left text-gray-500">Date</th>
                    <th className="py-2 text-left text-gray-500">Payment</th> */}
                    <th className="py-2 text-left text-gray-500">SĐT</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((customer) => (
                    <tr
                      key={customer.id}
                      className="border-b-[1px] border-gray-300 hover:bg-gray-50 font-roboto"
                    >
                      <td className="py-3 flex items-center space-x-2">
                        <div className="flex items-center gap-x-3">
                          <img
                            src={`/accounts/${customer.avatar}`}
                            alt={customer.name}
                            className="w-10 h-10 object-cover rounded-full"
                          />
                          {customer.name}
                        </div>
                      </td>
                      <td className="py-3">{customer.phoneNumber}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="w-3/5 bg-white p-2 border-[1px] border-gray-300 rounded-md">
            <AdminWeeklyRevenueChart orderBills={orderBillOfCurrentWeek} />
          </div>
        </div>
        {/* SẢN PHẨM TIÊU BIỂU */}
        <div className="bg-white border-[1px] border-gray-300 rounded-md p-2 mt-3">
          <h2 className="text-[17px] font-semibold text-gray-700">
            Sản phẩm tiêu biểu
          </h2>
          <div className="mt-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b font-roboto">
                  <th className="py-2 text-left text-gray-500">Tên sản phẩm</th>
                  <th className="py-2 text-left text-gray-500">Giá bán</th>
                  <th className="py-2 text-left text-gray-500">Số lượng</th>
                  <th className="py-2 text-left text-gray-500">Thể loại</th>
                  <th className="py-2 text-left text-gray-500">Đơn vị</th>
                </tr>
              </thead>
              <tbody>
                {products.length > 5 &&
                  products.slice(0, 5).map((product) => (
                    <tr
                      key={product.id}
                      className="border-b-[1px] border-gray-300 hover:bg-gray-50 font-roboto text-[15px]"
                    >
                      <td className="py-3 flex items-center space-x-2">
                        <div className="flex items-center gap-x-3">
                          <img
                            src={`/products/${product.image}`}
                            alt={product.productName}
                            className="w-10 h-10 object-cover rounded-md"
                          />
                          <p>{product.productName}</p>
                        </div>
                      </td>
                      <td className="py-3">{formatCurrency(product.price)}</td>
                      <td className="py-3">{product.quantity}</td>
                      <td className="py-3">{product.categoryName}</td>
                      <td className="py-3">{product.unit}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
        {/* ĐƠN HÀNG HÔM NAY */}
        <div className="bg-white border-[1px] border-gray-300 rounded-md p-2 mt-3">
          <h2 className="text-[17px] font-semibold text-gray-700">
            Đơn hàng hôm nay
          </h2>
          <div className="mt-2">
            {orderBillToday.length < 1 ? (
              <h2 className="text-[17px] font-roboto">
                Chưa có đơn hàng trong hôm nay
              </h2>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b font-roboto">
                    <th className="py-2 text-left text-gray-500">Mã hoá đơn</th>
                    <th className="py-2 text-left text-gray-500">
                      Nhân viên phụ trách
                    </th>
                    <th className="py-2 text-left text-gray-500">Tổng tiền</th>
                    <th className="py-2 text-left text-gray-500">Trạng thái</th>
                    <th className="py-2 text-left text-gray-500">Thời gian</th>
                    <th className="py-2 text-left text-gray-500">Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {orderBillToday.map((orderBill) => (
                    <tr
                      key={orderBill.id}
                      className="border-b-[1px] border-gray-300 hover:bg-gray-50 font-roboto text-[15px]"
                    >
                      <td className="py-3">{orderBill.id}</td>
                      <td className="py-3 flex items-center space-x-2">
                        <div className="flex items-center gap-x-3">
                          <img
                            src={`/accounts/${orderBill.staffAvatar}`}
                            alt={orderBill.staffName}
                            className="w-10 h-10 object-cover rounded-md"
                          />
                          <p>{orderBill.staffName}</p>
                        </div>
                      </td>
                      <td className="py-3 text-red-500 font-semibold">
                        {formatCurrency(orderBill.totalPrice)}
                      </td>
                      <td className="py-3">
                        <span
                          className={`px-3 py-1 rounded-lg text-sm font-semibold 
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
                      </td>
                      <td className="py-3">{formatDate(orderBill.createAt)}</td>
                      <td className="py-3">
                        <div className="flex gap-x-3 items-center">
                          <FaEye
                            className="cursor-pointer text-blue-500 hover:text-blue-700 text-[18px]"
                            onClick={() =>
                              navigate(`/admin/orderBills/${orderBill.id}`)
                            }
                          />
                          <span>Chi tiết</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
