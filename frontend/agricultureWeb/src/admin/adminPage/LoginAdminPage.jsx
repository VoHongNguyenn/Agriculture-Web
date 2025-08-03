import React, { useState } from "react";
import { logoAdmin } from "../../assets/index";
import ApiService from "../../service/ApiService";
import { useNavigate } from "react-router-dom";

const LoginAdminPage = () => {
  const [loginRequest, setLoginRequest] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLoginRequest((prev) => ({ ...prev, [name]: value }));
  };

  const login = async (e) => {
    e.preventDefault();
    try {
      if (!loginRequest.email || !loginRequest.password) {
        setError("Nhập đầy đủ email và password");
      } else {
        const result = await ApiService.login(loginRequest);
        if (result.statusCode === 200 && result.role === "ADMIN") {
          localStorage.setItem("token", result.token);
          localStorage.setItem("role", result.role);
          navigate("/admin", { replace: true });
        } else {
          setError("Tài khoản không hợp lệ");
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="flex h-screen items-center justify-center ">
        <div className="min-w-[550px] min-h-[450px] border-[1px] border-gray-300 rounded-md p-3">
          {/* logo */}
          <div className="flex gap-x-3 items-center justify-center">
            <img
              src={logoAdmin}
              alt="Logo"
              className="w-20 h-20 object-cover"
            />
            <h2 className="text-[35px] font-semibold text-green-800">
              MonaFresh
            </h2>
          </div>
          <div className="text-center mt-2">
            <h2 className="text-3xl font-semibold">LOGIN</h2>
          </div>
          {/* Form */}
          <form action="POST" onSubmit={login} className="mt-5 px-5">
            <div>
              <h2 className="text-xl mb-2 font-semibold text-[#3D8D7A]">
                Email
              </h2>
              <input
                type="email"
                name="email"
                id="email"
                className="px-3 py-2 w-full border-[1px] border-gray-300 rounded-md focus:border-gray-500 focus:outline-none"
                onChange={handleInputChange}
              />
            </div>
            <div className="mt-5">
              <h2 className="text-xl mb-2 font-semibold text-[#3D8D7A]">
                Password
              </h2>
              <input
                type="password"
                name="password"
                id="password"
                className="px-3 py-2 w-full border-[1px] border-gray-300 rounded-md focus:border-gray-500 focus:outline-none"
                onChange={handleInputChange}
              />
            </div>
            <div className="mt-3">
              <p className="text-red-500">{error}</p>
            </div>
            <div className="mt-3 flex items-center justify-end">
              <p className="text-[16px] text-gray-500">Quên mật khẩu</p>
            </div>
            <div className="mt-3 mb-3">
              <button
                type="submit"
                className="bg-[#16C47F] w-full rounded-md text-white font-semibold py-2 hover:opacity-70 active:opacity-95 cursor-pointer"
              >
                ĐĂNG NHẬP
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginAdminPage;
