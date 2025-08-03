import React from "react";
import { formatCurrency } from "../utils/formatCurrency";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteCartItem,
  fetchCartByAccountCustomerId,
  updateQuantityProductInCart,
  decreaseCartItemQuantity,
  increaseCartItemQuantity,
} from "../redux/AuthSlice";
import ApiService from "../service/ApiService";

const CartItem = ({ cartItem, handleSelectdCartItem, selectedCartItemIDs }) => {
  const loggedInAccount = useSelector((state) => state.auth.loggedInAccount);
  const dispatch = useDispatch();

  // console.log(loggedInAccount);

  const handleDeleteCartItem = async (cartItemId) => {
    try {
      dispatch(deleteCartItem(cartItemId));
    } catch (error) {
      console.log(error);
    }
  };

  const handleIncreaseCartItemQuantity = async (cartItemId) => {
    try {
      // dispatch(updateQuantityProductInCart({ cartItemId, newQuantity }));
      dispatch(increaseCartItemQuantity(cartItemId));
    } catch (error) {
      console.log(error);
    }
  };

  const handleDecreaseCartItemQuantity = async (cartItemId) => {
    try {
      if (cartItem.quantity === 1) {
        dispatch(deleteCartItem(cartItemId));
      } else {
        dispatch(decreaseCartItemQuantity(cartItemId));
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="pr-10">
        <div>
          <div className="flex items-center justify-between gap-6 mt-6">
            <div>
              {/* checkbox để chọn sản phẩm cần mua */}
              <input
                type="checkbox"
                // checked={
                //   Array.isArray(selectedCartItems) &&
                //   selectedCartItems.includes(cartItem.id)
                // }
                // onChange={() => handleSelectdCartItem(cartItem.id)}
                checked={selectedCartItemIDs.includes(cartItem.id)} // Kiểm tra xem sản phẩm có được chọn không
                onChange={() => handleSelectdCartItem(cartItem.id)} // Gọi hàm từ props khi thay đổi
              />
            </div>
            <div className="flex items-center gap-2">
              <img
                className="w-[130px] h-[100px] object-cover border-[1px] border-gray-100 rounded-md shadow-md"
                src={`../../public/products/${cartItem.productImage}`}
                alt="productImg"
              />
            </div>
            <h2 className="w-52">{cartItem.productName}</h2>
            <p className="w-10 text-red-600">
              {formatCurrency(cartItem.productPrice)}
            </p>
            <div className="w-56 flex items-center justify-between text-gray-500 gap-4 border-[1px] border-gray-300 rounded-md p-3 ml-3">
              <p className="text-sm">Số lượng</p>
              <div className="flex items-center gap-4 text-sm font-semibold">
                <button
                  onClick={() => handleDecreaseCartItemQuantity(cartItem.id)}
                  className="border h-5 font-normal text-lg flex items-center justify-center px-2
                           hover:bg-gray-700 hover:text-white cursor-pointer duration-300 active:bg-black"
                >
                  -
                </button>
                <span>{cartItem.quantity}</span>
                <button
                  onClick={() => handleIncreaseCartItemQuantity(cartItem.id)}
                  className="border h-5 font-normal text-lg flex items-center justify-center px-2
                           hover:bg-gray-700 hover:text-white cursor-pointer duration-300 active:bg-black"
                >
                  +
                </button>
              </div>
            </div>
            <p className="w-14 ">
              {formatCurrency(cartItem.productPrice * cartItem.quantity)}
            </p>
            <button
              onClick={() => handleDeleteCartItem(cartItem.id)}
              className="bg-red-500 text-white rounded-lg px-4 py-2 font-semibold cursor-pointer"
            >
              Xoá
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
