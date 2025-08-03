import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { anhLoginPage } from "../assets";
import { useSelector, useDispatch } from "react-redux";
import { fetchLoggedInAccount } from "../redux/AuthSlice";
import ApiService from "../service/ApiService";

const LoginCustomerPage = () => {
  const [loginRequest, setLoginRequest] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const loggedInAccount = useSelector((state) => state.auth.loggedInAccount);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/register";

  const handleGetLoginRequest = (e) => {
    const { name, value } = e.target;
    setLoginRequest((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      if (loginRequest.email == null || loginRequest.password == null) {
        setError("Vui lòng nhập đầy đủ thông tin");
        return;
      }
      const result = await ApiService.login(loginRequest);
      if (result.statusCode === 200) {
        localStorage.setItem("token", result.token);
        localStorage.setItem("role", result.role);
        dispatch(fetchLoggedInAccount());
        if (result.role === "CUSTOMER") {
          navigate("/", { replace: true });
        } else {
          // setError("Tài khoản khách hàng không hợp lệ");
          navigate(from, { replace: true });
        }
      }
    } catch (error) {
      setError("Đăng nhập không thành công.");
      console.log(error);
    }
  };

  return (
    <div>
      <div className="max-w-screen-xl w-full mx-auto flex items-center justify-center gap-10 py-10 my-10">
        <div className="w-[850px] h-[500px] border-[1px] border-gray-200 shadow-xl flex gap-2">
          <div className="w-1/2 h-full">
            <img
              src={anhLoginPage}
              className="w-full h-full object-cover"
              alt="AnhLogin"
            />
          </div>
          <div className="w-1/2 p-3">
            <h2 className="my-5 text-3xl text-center font-bold text-[#16C47F]">
              Đăng nhập
            </h2>
            <form onSubmit={handleLogin}>
              <div className="w-full">
                <h3 className="text-[17px] font-semibold mb-2 mt-4">Email</h3>
                <input
                  type="email"
                  name="email"
                  value={loginRequest.email}
                  className="border-[1px] w-full p-2 border-gray-300"
                  onChange={handleGetLoginRequest}
                />
              </div>
              <div className="w-full">
                <h3 className="text-[17px] font-semibold mb-2 mt-4">
                  Mật khẩu
                </h3>
                <input
                  type="password"
                  className="border-[1px] w-full p-2 border-gray-300"
                  name="password"
                  value={loginRequest.password}
                  onChange={handleGetLoginRequest}
                />
              </div>
              {error && <p className="mt-2 text-red-500">{error}</p>}
              <div className="flex items-center justify-between my-3">
                <button
                  className="bg-green-500 text-white px-4 py-2 rounded-md text-xl font-mono cursor-pointer hover:bg-green-400 active:bg-green-500"
                  type="submit"
                >
                  Đăng nhập
                </button>
                <p className="text-[17px] text-[#16C47F] font-sans">
                  Quên mật khẩu
                </p>
              </div>
            </form>

            <div className="mt-5">
              <p className="text-[17px]">
                Bạn chưa có tài khoản.{" "}
                <Link className="text-[#3dc13b] text-[18px] font-semibold cursor-pointer">
                  Đăng ký
                </Link>{" "}
                ngay.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginCustomerPage;
