import React, { useEffect, useState } from "react";
import { formatCurrency } from "../utils/formatCurrency";
import { Link, useNavigate } from "react-router-dom";
import { CartItem } from "../components";
import { useDispatch, useSelector } from "react-redux";
import { fetchCartByAccountCustomerId } from "../redux/AuthSlice";
import { toast, ToastContainer } from "react-toastify";

const CartPage = () => {
  const loggedInAccount = useSelector((state) => state.auth.loggedInAccount);
  const cart = useSelector((state) => state.auth.cartList);
  const [selectedCartItemIDs, setSelectedCartItemIDs] = useState([]);
  const [totalCartPrice, setTotalCartPrice] = useState(0);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // console.log(cart);

  // const totalCartPrice = 0;

  // console.log(selectedCartItems);

  useEffect(() => {
    dispatch(fetchCartByAccountCustomerId(loggedInAccount.id));
  }, [loggedInAccount]);

  const handleSelectdCartItem = (cartItemId) => {
    const isExistCartItemID = selectedCartItemIDs.some(
      (id) => id === cartItemId
    );
    if (isExistCartItemID) {
      // nếu cartItem đã tồn tại trong selectedCartItems => thì bỏ nó đi
      const newSelectedCartItems = selectedCartItemIDs.filter(
        (id) => id !== cartItemId
      );
      setSelectedCartItemIDs(newSelectedCartItems);
    } else {
      // nếu cartItem chưa tồn tại trong selectedCartItems => thêm vào
      setSelectedCartItemIDs((prev) => [...prev, cartItemId]);
    }
  };

  const handleNavigateToCheckoutPage = () => {
    if (selectedCartItemIDs.length <= 0) {
      // tức người dùng chưa chọn sản phẩm nào để thanh toán
      toast.error("Vui lòng chọn sản phẩm để thanh toán");
      return;
    } else {
      navigate("/checkout", { state: { selectedCartItemIDs } });
    }
  };

  const calculateTotalPrice = () => {
    // Nếu cart chưa load xong hoặc rỗng, không làm gì cả
    if (
      !Array.isArray(cart.cartItemDTOList) ||
      cart.cartItemDTOList.length === 0
    ) {
      setTotalCartPrice(0);
      return;
    } else {
      // lấy các sản phẩm được tick chọn
      const selectedProducs = cart.cartItemDTOList.filter((item) =>
        selectedCartItemIDs.includes(item.id)
      );
      console.log(selectedProducs);
      const result = selectedProducs.reduce((total, item) => {
        return (total += item.productPrice * item.quantity);
      }, 0);
      setTotalCartPrice(result);
    }
  };

  useEffect(() => {
    calculateTotalPrice();
  }, [selectedCartItemIDs, cart]);

  return (
    <div>
      <div className="max-w-screen-xl mx-auto">
        <div className="flex items-center gap-x-3 text-[18px] font-semibold">
          <Link to={"/"}>Home</Link>
          <p>/</p>
          <p>Cart</p>
        </div>
        <div className="flex gap-3 mt-14 ">
          <div className="border-[1px] border-gray-200 min-h-[500px] shadow-xl p-3 w-2/3 rounded-xl">
            <div className="ml-6">
              <h2 className="text-[20px] font-semibold">Sản phẩm</h2>
            </div>
            <div>
              {cart?.cartItemDTOList?.map((cartItem) => {
                return (
                  <div key={cartItem.id}>
                    <CartItem
                      cartItem={cartItem}
                      handleSelectdCartItem={handleSelectdCartItem}
                      selectedCartItemIDs={selectedCartItemIDs}
                      // handleSelectCartItem={handleSelectCartItem}
                      // selectedProducts={selectedProducts}
                    />
                  </div>
                );
              })}
            </div>
          </div>
          <div className="w-1/3 h-[450px] bg-[#fafafa] py-6 px-4 border-[1px] border-gray-200 shadow-xl rounded-md">
            <div className="flex flex-col gap-6 border-b-[1px] border-b-gray-400 pb-6">
              <h2 className="text-2xl font-medium">Thanh toán</h2>
              <p className="flex items-center gap-4 text-base">
                Subtotal
                <span className="font-titleFont font-bold text-lg">
                  {formatCurrency(totalCartPrice)}
                </span>
              </p>
              <p className="flex items-start gap-4 text-base">
                Shipping
                <span>
                  Nhận ship trên toàn quốc. Lorem ipsum dolor sit amet,
                  consectetur adipisicing elit. Placeat dolorem deleniti sunt
                  enim laudantium doloremque nostrum.
                </span>
              </p>
            </div>
            <p className="font-titleFont font-semibold flex justify-between mt-6">
              Tổng tiền
              <span className="text-[22px] text-red-700 font-bold">
                {formatCurrency(totalCartPrice)}
              </span>
            </p>
            <button
              className="text-xl bg-green-600 text-white w-full py-3 mt-6 hover:bg-green-500 active:bg-green-400 cursor-pointer"
              onClick={handleNavigateToCheckoutPage}
            >
              Mua hàng
            </button>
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

export default CartPage;
