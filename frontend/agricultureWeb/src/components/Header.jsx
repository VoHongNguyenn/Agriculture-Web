import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logoNew } from "../assets";
import {
  FaSearch,
  FaPhoneAlt,
  FaShoppingCart,
  FaUser,
  FaHeart,
  FaShoppingBag,
  FaBars,
} from "react-icons/fa";
import { MdAccountCircle } from "react-icons/md";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchLoggedInAccount,
  logoutAccount,
  fetchCartByAccountCustomerId,
} from "../redux/AuthSlice";
import ApiService from "../service/ApiService";

const Header = () => {
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [quantity, setQuantity] = useState(0);
  const loggedInAccount = useSelector((state) => state.auth.loggedInAccount);
  const cart = useSelector((state) => state.auth.cartList);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchLoggedInAccount()); // Gọi API khi component mount
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchCartByAccountCustomerId(loggedInAccount.id));
  }, [loggedInAccount]);

  // console.log(cart);

  const navigateToCartPage = () => {
    if (ApiService.isCustomer()) {
      navigate("/cart");
    } else {
      navigate("/loginCustomer");
    }
  };

  // useEffect(() => {
  //   const handleScroll = () => {
  //     setIsScrolled(window.scrollY > 50);
  //   };
  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);

  const logout = () => {
    ApiService.logout();
    navigate("/loginCustomer");
    setIsOpenMenu(false);
    dispatch(logoutAccount);
  };

  return (
    <div>
      <div className="w-full h-[105px] pt-2 bg-white border-b-[1px] border-black sticky top-0 z-50">
        <div className="max-w-screen-xl h-full mx-auto">
          <div className="flex items-center justify-between">
            <div className="mr-10">
              <Link to={"/"}>
                {/* <img
                  className="w-[150px] h-[70px] object-contain"
                  src={logoNew}
                  alt="LogoDark"
                /> */}
                <div className="pr-3 text-[34px] font-bold text-blue-900">
                  <span className="text-green-500">V</span>egist
                </div>
              </Link>
            </div>
            <div className="flex-1 mr-6">
              {/* ô search product theo tên */}
              <div className="relative w-full max-w-lg">
                <input
                  name="searchProductName"
                  // value={searchProductName}
                  type="search"
                  placeholder="Nhập sản phẩm cần tìm..."
                  className="w-full border-[1px] bg-[#EDF4F4] border-slate-400 rounded-md pl-4 pr-12 py-2 outline-none text-gray-700"
                  // onChange={getSearchProductName}
                />
                <button
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 cursor-pointer"
                  // onClick={searchProductsByName}
                >
                  <FaSearch size={18} />
                </button>
              </div>
            </div>
            <div className="flex items-center gap-x-6">
              {/* sdt */}
              <div className="flex items-center">
                <div className="bg-orange-300 rounded-full mr-3 h-[40px] w-[40px] flex items-center justify-center">
                  <FaPhoneAlt className="text-2xl text-orange-600 " />
                </div>
                <div>
                  <h2 className="text-[15px] font-medium">Hỗ trợ</h2>
                  <h2 className="text-[16px] font-semibold text-orange-500">
                    0678 915 278
                  </h2>
                </div>
              </div>
              {/* tài khoản đang đăng nhập */}
              {ApiService.isCustomer() ? (
                <div className="flex items-center relative">
                  <button
                    className="bg-blue-300 rounded-full mr-3 h-[40px] w-[40px] flex items-center justify-center"
                    onClick={() => setIsOpenMenu(!isOpenMenu)}
                  >
                    <img
                      src={`../../public/accounts/${loggedInAccount.avatar}`}
                      alt={loggedInAccount.name}
                      className="w-full h-full rounded-full object-cover cursor-pointer"
                    />
                  </button>
                  {/* Menu dropdown */}
                  {isOpenMenu && (
                    <div className="absolute right-0 mt-[200px] w-48 border-[1px] border-gray-200 bg-white shadow-lg rounded-lg py-2 z-50">
                      <Link
                        to="/customerProfile"
                        onClick={() => setIsOpenMenu(false)}
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        Trang cá nhân
                      </Link>
                      <Link
                        to="/change-password"
                        onClick={() => setIsOpenMenu(false)}
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        Thay đổi mật khẩu
                      </Link>
                      <button
                        onClick={logout}
                        className="w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100"
                      >
                        Đăng xuất
                      </button>
                    </div>
                  )}
                  <div className="text-gray-700">
                    <h2 className="text-[15px] font-medium">
                      {loggedInAccount.userName}
                    </h2>
                    <button
                      type="button"
                      className="text-[16px] font-semibold text-blue-500 cursor-pointer"
                      onClick={logout}
                    >
                      Đăng xuất
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center">
                  <div className="bg-blue-300 rounded-full mr-3 h-[40px] w-[40px] flex items-center justify-center">
                    <MdAccountCircle className="text-2xl text-blue-600 cursor-pointer" />
                  </div>
                  <div className="text-gray-700">
                    <h2 className="text-[15px] font-medium">Tài khoản</h2>
                    <Link
                      type="button"
                      to={"/loginCustomer"}
                      className="text-[16px] font-semibold text-blue-500"
                    >
                      Đăng nhập
                    </Link>
                  </div>
                </div>
              )}
              {/* <div className="flex items-center">
                <div className="bg-blue-300 rounded-full mr-3 h-[40px] w-[40px] flex items-center justify-center">
                  <MdAccountCircle className="text-2xl text-blue-600 cursor-pointer" />
                </div>
                <div className="text-gray-700">
                  <h2 className="text-[15px] font-medium">Tài khoản</h2>
                  <Link
                    type="button"
                    to={"/loginCustomer"}
                    className="text-[16px] font-semibold text-blue-500"
                  >
                    Đăng nhập
                  </Link>
                </div>
              </div> */}
              {/* giỏ hàng */}
              <div className="flex items-center">
                <div className="bg-green-300 rounded-full mr-3 h-[40px] w-[40px] flex items-center justify-center">
                  <button
                    className="cursor-pointer"
                    onClick={navigateToCartPage}
                  >
                    <FaShoppingCart className="text-2xl text-green-600 " />
                  </button>
                </div>
                <div>
                  <h2 className="text-[15px] font-medium">Giỏ hàng</h2>
                  <h2 className="text-[15px] font-semibold text-green-500">
                    {/* {cart?.totalQuantity || 0} sản phẩm */}
                    {ApiService.isCustomer() ? cart?.totalQuantity : 0} sản phẩm
                  </h2>
                </div>
              </div>
            </div>
          </div>
          <div className="ml-[150px] mt-2">
            <div>
              <ul className="flex items-center gap-x-8 font-roboto">
                <Link
                  to={"/"}
                  className="text-lg text-slate-700 font-medium hover:text-orange-900 
                            hover:underline underline-offset-2 decoration-[1px] 
                            cursor-pointer duration-300"
                >
                  Trang chủ
                </Link>
                <Link
                  to={"/introduce"}
                  className="text-lg text-slate-700 font-medium hover:text-orange-900 
                            hover:underline underline-offset-2 decoration-[1px] 
                            cursor-pointer duration-300"
                >
                  Giới thiệu
                </Link>
                <Link
                  to={"/products"}
                  className="text-lg text-slate-700 font-medium hover:text-orange-900 
                            hover:underline underline-offset-2 decoration-[1px] 
                            cursor-pointer duration-300"
                >
                  Sản phẩm
                </Link>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
