import React, { useEffect, useState } from "react";
import ApiService from "../../service/ApiService";
import { useSelector } from "react-redux";
import { formatCurrency } from "../../utils/formatCurrency";
import { FaTrashAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AdminAddImportBillPage = () => {
  const loggedInAdminAccount = useSelector(
    (state) => state.admin.loggedInAdminAccount
  );
  const [products, setProducts] = useState([]);
  const [providers, setProviders] = useState([]);
  const [createImportBillItemRequestList, setCreateImportBillItemRequestList] =
    useState([]);
  const [selectedProviderID, setSelectedProviderID] = useState(0);
  const [totalImportPrice, setTotalImportPrice] = useState(0);
  const navigate = useNavigate();

  //   console.log(loggedInAdminAccount);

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

  const loadAllProvider = async () => {
    try {
      const result = await ApiService.getAllProvider();
      if (result.statusCode === 200) {
        setProviders(result.providerList);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadAllProduct();
    loadAllProvider();
  }, []);

  const calculateTotalImportPrice = () => {
    let result = createImportBillItemRequestList.reduce((kq, item) => {
      return (kq += item.quantity * item.importPrice);
    }, 0);
    setTotalImportPrice(result);
  };

  useEffect(() => {
    calculateTotalImportPrice();
  }, [createImportBillItemRequestList]);

  const addProductTocreateImportBillItemRequestList = (
    productId,
    productName
  ) => {
    try {
      const existItem = createImportBillItemRequestList.find(
        (item) => item.productId === productId
      );
      if (existItem) {
        const updatedList = createImportBillItemRequestList.map((item) => {
          if (item.productId === existItem.productId) {
            return { ...item, quantity: item.quantity + 1 };
          }
          return item;
        });
        setCreateImportBillItemRequestList(updatedList);
      } else {
        const data = {
          productId: productId,
          productName: productName,
          quantity: 1,
          importPrice: 1,
        };
        setCreateImportBillItemRequestList((prev) => [...prev, data]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deleteItemInCareteImportBillItemRequestList = (productId) => {
    try {
      const newList = createImportBillItemRequestList.filter(
        (item) => item.productId !== productId
      );
      setCreateImportBillItemRequestList(newList);
    } catch (error) {
      console.log(error);
    }
  };

  const changeQuantityItem = (productId, newQuantity) => {
    try {
      const updatedList = createImportBillItemRequestList.map((item) => {
        if (item.productId === productId) {
          return { ...item, quantity: newQuantity };
        }
        return item;
      });
      setCreateImportBillItemRequestList(updatedList);
    } catch (error) {
      console.log(error);
    }
  };

  const changeImportPrice = (productId, newImportPrice) => {
    try {
      const updatedList = createImportBillItemRequestList.map((item) => {
        if (item.productId === productId) {
          return { ...item, importPrice: newImportPrice };
        }
        return item;
      });
      setCreateImportBillItemRequestList(updatedList);
    } catch (error) {
      console.log(error);
    }
  };

  const createImportBill = async () => {
    try {
      const data = {
        accountInChargeId: loggedInAdminAccount.id,
        providerId: selectedProviderID,
        importBillEntity: { totalPrice: totalImportPrice },
        createImportBillItemRequestList: createImportBillItemRequestList,
      };
      const result = await ApiService.createImportBill(data);
      if (result.statusCode === 200) {
        navigate("/admin/importBills");
        toast.success("Thêm hoá đơn nhập hàng thành công");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div>
        <h2 className="text-[18px] font-roboto">Tạo hoá đơn nhập hàng</h2>
        <div className="mt-2 p-2 bg-white border-[1px] border-gray-300 rounded-md">
          {/* NƠI CHỌN SẢN PHẨM VÀ NHÀ CUNG CẤP */}
          <div className="flex gap-x-5">
            {/* TABLE SẢN PHẨM */}
            <div className="w-1/2 h-[400px] overflow-hidden border-[1px] border-gray-300 rounded-md">
              <div className="overflow-y-auto h-full">
                <table className="min-w-full border-[1px] border-gray-300 border-collapse">
                  <thead className="border-[1px] border-gray-300">
                    <tr className="bg-[#EEF2F7] text-left text-gray-800 text-sm">
                      <th className="p-3 border">Mã sản phẩm</th>
                      <th className="p-3 border">Tên sản phẩm</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id}>
                        <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto text-[16px]">
                          {product.id}
                        </td>
                        <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto text-[16px]">
                          <div className="flex items-center gap-x-[10px]">
                            <img
                              src={`/products/${product.image}`}
                              alt={product.productName}
                              className="w-[30px] h-[30px] rounded-md object-cover"
                            />
                            <div>
                              <h2 className="text-[17px]">
                                {product.productName}
                              </h2>
                              <span className="text-gray-500">
                                {product.categoryName}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="border-[1px] border-gray-300 px-2 py-[5px] font-roboto text-[16px]">
                          <button
                            className="px-2 py-[4px] bg-[#13BA94] text-white rounded-md hover:opacity-70 active:opacity-90 cursor-pointer"
                            onClick={() =>
                              addProductTocreateImportBillItemRequestList(
                                product.id,
                                product.productName
                              )
                            }
                          >
                            ADD
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            {/* CHỌN NHÀ CUNG CẤP */}
            <div className="w-1/3">
              <h2 className="my-2 text-[16px]">Nhà cung cấp</h2>
              <select
                name="selectedProviderID"
                id="selectedProviderID"
                className="border-[1px] w-full rounded-md py-[11px] px-2 focus:border-gray-500 focus:outline-none"
                onChange={(e) => setSelectedProviderID(e.target.value)}
              >
                {providers.map((provider) => (
                  <option key={provider.id} value={provider.id}>
                    {provider.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {/* TABLE HIỂN THỊ CÁC SẢN PHẨM ĐÃ CHỌN VÀ CÓ THỂ CHỈNH SỬA SỐ LƯỢNG */}
          <div className="mt-5 flex gap-x-3">
            <div className="w-[70%] h-[300px] overflow-hidden border-[1px] border-gray-300">
              <div className="overflow-y-auto h-full">
                <table className="min-w-full border-collapse">
                  <thead className="sticky top-0 bg-[#EEF2F7] text-left text-gray-800 text-sm z-10">
                    <tr>
                      <th className="p-2 border w-[80px]">ID</th>
                      <th className="p-2 border">Tên sản phẩm</th>
                      <th className="p-2 border">Số lượng</th>
                      <th className="p-2 border">Giá nhập</th>
                      <th className="p-2 border">Thành tiền</th>
                      <th className="p-2 border"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {createImportBillItemRequestList.length > 0 &&
                      createImportBillItemRequestList.map((item) => (
                        <tr key={item.productId}>
                          <td className="font-roboto text-[16px] border-[1px] border-gray-300 px-2 py-[5px]">
                            {item.productId}
                          </td>
                          <td className="font-roboto text-[16px] border-[1px] border-gray-300 px-2 py-[5px]">
                            <div className="flex gap-x-3 items-center">
                              <span>{item.productName}</span>
                            </div>
                          </td>
                          <td className="w-[100px] font-roboto text-[16px] border-[1px] border-gray-300 px-2 py-[5px]">
                            {/* {item.quantity} */}
                            <input
                              type="number"
                              name="itemQuantity"
                              id="itemQuantity"
                              min={1}
                              className="w-full bg-gray-100 border-[1px] border-gray-200 px-2 focus:border-gray-500 focus:outline-none"
                              value={item.quantity}
                              onChange={(e) =>
                                changeQuantityItem(
                                  item.productId,
                                  Number(e.target.value)
                                )
                              }
                            />
                          </td>
                          <td className="w-[150px] font-roboto text-[16px] border-[1px] border-gray-300 px-2 py-[5px]">
                            {/* {formatCurrency(item.importPrice)} */}
                            <input
                              type="number"
                              name="itemPrice"
                              id="itemPrice"
                              className="w-[150px] bg-gray-100 border-[1px] border-gray-200 px-2 focus:border-gray-500 focus:outline-none"
                              value={item.importPrice}
                              onChange={(e) =>
                                changeImportPrice(
                                  item.productId,
                                  Number(e.target.value)
                                )
                              }
                            />
                          </td>
                          <td className="font-roboto text-[16px] border-[1px] border-gray-300 px-2 py-[5px]">
                            {formatCurrency(item.importPrice * item.quantity)}
                          </td>
                          <td className="font-roboto text-[16px] border-[1px] border-gray-300 px-2 py-[5px]">
                            <div className="flex items-center justify-between">
                              <FaTrashAlt
                                className="text-red-500 cursor-pointer"
                                onClick={() =>
                                  deleteItemInCareteImportBillItemRequestList(
                                    item.productId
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
            {/* NÚT THANH TOÀN VÀ TỔNG TIỀN HOÁ ĐƠN */}
            <div className="w-[30%] bg-white border-[1px] border-gray-300 p-3">
              <h2 className="text-xl font-semibold">THANH TOÁN</h2>
              <div className="flex items-center justify-between my-2 font-roboto">
                <p>Tổng tiền</p>
                <h2>{formatCurrency(totalImportPrice)}</h2>
              </div>
              <div className="flex items-center justify-between my-2 font-roboto">
                <p>Phụ thu</p>
                <h2>0</h2>
              </div>
              <div className="flex items-center justify-between my-2 font-roboto">
                <p>Thuế</p>
                <h2>0</h2>
              </div>
              <div className="flex items-center justify-between my-2 font-roboto">
                <p>Thành tiền</p>
                <h2 className="text-xl text-red-500 font-semibold">
                  {formatCurrency(totalImportPrice)}
                </h2>
              </div>
              <button
                className="bg-[#13BA94] text-white text-xl px-5 py-2 mt-5 rounded-md hover:opacity-85 active:opacity-90 cursor-pointer"
                onClick={createImportBill}
              >
                Thêm hoá đơn
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAddImportBillPage;
