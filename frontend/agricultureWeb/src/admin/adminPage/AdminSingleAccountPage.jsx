import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ApiService from "../../service/ApiService";

const AdminSingleAccountPage = () => {
  const [account, setAccount] = useState({
    id: 0,
    name: "",
    userName: "",
    email: "",
    avatar: "",
    role: "",
    phoneNumber: "",
    address: {
      addressDetail: "",
      village: "",
      district: "",
      province: "",
    },
  });
  const { id } = useParams();

  //   console.log(account);

  const loadAccountById = async (id) => {
    try {
      const result = await ApiService.getAccountById(id);
      if (result.statusCode === 200) {
        setAccount(result.account);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadAccountById(id);
  }, [id]);

  return (
    <div>
      <div>
        <div className="mb-5">
          <h2 className="text-[18px] font-semibold">Thông tin tài khoản</h2>
        </div>
        <div className="mt-2 bg-white p-3 border-[1px] border-gray-200 rounded-md min-h-[500px]">
          <div>
            <img
              src={`/accounts/${account.avatar}`}
              alt={account.name}
              className="w-[200px] h-[200px] object-cover rounded-md"
            />
          </div>
          <div className="mt-5 grid grid-cols-3 gap-x-2 gap-y-5">
            <div className="font-roboto">
              <h2>Họ tên</h2>
              <p className="text-[18px]">{account.name}</p>
            </div>
            <div className="font-roboto">
              <h2>User name</h2>
              <p className="text-[18px]">{account.userName}</p>
            </div>
            <div className="font-roboto">
              <h2>Email</h2>
              <p className="text-[18px]">{account.email}</p>
            </div>
            <div className="font-roboto">
              <h2>Role</h2>
              <p className="text-[18px]">{account.role}</p>
            </div>
            <div className="font-roboto">
              <h2>Số điện thoại</h2>
              <p className="text-[18px]">{account.phoneNumber}</p>
            </div>
            <div className="font-roboto">
              <h2>Địa chỉ</h2>
              <p className="text-[18px]">
                {account.address.addressDetail +
                  ", " +
                  account.address.village +
                  ", " +
                  account.address.district +
                  ", " +
                  account.address.province}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSingleAccountPage;
