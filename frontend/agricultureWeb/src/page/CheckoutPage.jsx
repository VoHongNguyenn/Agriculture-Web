import React, { useEffect, useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import ApiService from "../service/ApiService";
import { formatCurrency } from "../utils/formatCurrency";
import { useDispatch, useSelector } from "react-redux";
import { fetchLoggedInAccount } from "../redux/AuthSlice";
import { toast, ToastContainer } from "react-toastify";

const CheckoutPage = () => {
  const location = useLocation();
  const { selectedCartItemIDs } = location.state || { selectedCartItemIDs: [] };
  // selectedCartItemIDs chứa list các id cartItem đã được chọn
  const [selectedCartItems, setSelectedCartItems] = useState([]);
  // selectedCartItems lấy ra danh sách các cartItem để tiến hành thanh toán
  const loggedInAccount = useSelector((state) => state.auth.loggedInAccount);
  const [totalPrice, setTotalPrice] = useState(0);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  let shipPrice = 0;

  // console.log(selectedCartItemIDs);
  // console.log(selectedCartItems);
  // console.log(loggedInAccount);

  const loadCartItems = async (cartItemIds) => {
    try {
      const result = await ApiService.getCartItemByCartItemIds(cartItemIds);
      //   console.log(result);
      setSelectedCartItems(result);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    dispatch(fetchLoggedInAccount());
  }, []);

  useEffect(() => {
    loadCartItems(selectedCartItemIDs);
  }, [selectedCartItemIDs]);

  useEffect(() => {
    const total = selectedCartItems.reduce((total, item) => {
      return total + item.productPrice * item.quantity;
    }, 0);
    setTotalPrice(total);
  }, [selectedCartItems]);

  const createOrderBill = async () => {
    try {
      const orderBillItems = selectedCartItems.map((cartItem) => ({
        quantity: cartItem.quantity,
        salePriceOfProduct: cartItem.productPrice,
        productId: cartItem.productId,
      }));
      const orderBill = { status: "PENDING" };
      const createOrderBillRequest = {
        customerId: loggedInAccount.id,
        staffId: 10,
        orderBillEntity: orderBill,
        createOrderBillItemRequestList: orderBillItems,
      };
      const result = await ApiService.createOrderBill(createOrderBillRequest);
      if (result.statusCode === 200) {
        // xoá từng cartItem by id
        for (let cartItemId of selectedCartItemIDs) {
          await ApiService.deleteCartItemById(cartItemId);
        }
        navigate("/cart");
        toast.success("Đơn hàng thành công");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="max-w-screen-xl mx-auto min-h-[550px]">
        <div className="flex gap-x-2 items-center text-[20px] font-semibold mb-8">
          <Link to={"/"}>Home</Link>
          <p>/</p>
          <Link to={"/cart"}>Cart</Link>
          <p>/</p>
          <h2>Thanh toán</h2>
        </div>
        <div className="flex gap-x-4">
          <div className="w-[60%]">
            <div className="w-full">
              <div className="flex gap-x-5 mb-4">
                <h2 className="w-[150px] text-[17px] font-roboto">
                  Khánh hàng
                </h2>
                <p className="flex-1 text-[17px] font-roboto">
                  {loggedInAccount.name}
                </p>
              </div>
              <div className="flex gap-x-5 mb-4">
                <h2 className="w-[150px] text-[17px] font-roboto">
                  Số điện thoại
                </h2>
                <p className="flex-1 text-[17px] font-roboto">
                  {loggedInAccount.phoneNumber}
                </p>
              </div>
              <div className="flex gap-x-5 mb-4">
                <h2 className="w-[150px] text-[17px] font-roboto">Địa chỉ</h2>
                <p className="flex-1 text-[17px] font-roboto">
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
            <div className="mt-3">
              {selectedCartItems.map((cartItem) => (
                <div
                  key={cartItem.id}
                  className="my-5 flex items-center gap-x-4"
                >
                  {/* Ảnh + Tên sản phẩm */}
                  <div className="flex items-center w-[300px]">
                    <img
                      src={`/products/${cartItem.productImage}`}
                      alt={cartItem.productName}
                      className="w-16 h-16 rounded-md object-cover"
                    />
                    <p className="text-[16px] font-roboto ml-2">
                      {cartItem.productName}
                    </p>
                  </div>

                  {/* Giá + Số lượng cùng hàng, tách ra một chút */}
                  <div className="grid grid-cols-[auto_auto] gap-x-6 text-[16px] font-roboto">
                    <div className="flex gap-x-3 items-center">
                      <p>Giá:</p>
                      <span className="text-red-600">
                        {formatCurrency(cartItem.productPrice)}
                      </span>
                    </div>
                    <div className="flex gap-x-3 items-center">
                      <p>Số lượng:</p>
                      <span>{cartItem.quantity}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="w-[40%] px-3">
            <div className="flex items-center gap-x-2 mb-3 text-[18px] font-roboto">
              <h2 className="w-[200px]">Tổng tiền</h2>
              <span className="flex-1">{formatCurrency(totalPrice)}</span>
            </div>
            <div className="flex items-center gap-x-2 mt-3 text-[18px] font-roboto">
              <h2 className="w-[200px]">Phí vận chuyển</h2>
              <span className="flex-1">{formatCurrency(shipPrice)}</span>
            </div>
            <div className="flex items-center gap-x-2 mt-3 text-[18px] font-semibold">
              <h2 className="w-[200px]">Thanh toán</h2>
              <span className="flex-1 text-red-600">
                {formatCurrency(totalPrice + shipPrice)}
              </span>
            </div>
            <div className="mt-10">
              <button
                className="px-5 py-2 font-semibold bg-[#009999] text-white rounded-md cursor-pointer hover:opacity-75 active:opacity-80"
                onClick={createOrderBill}
              >
                THANH TOÁN
              </button>
            </div>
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

export default CheckoutPage;
