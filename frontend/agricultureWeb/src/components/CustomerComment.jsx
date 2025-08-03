import React from "react";
import { userLogo } from "../assets";

const CustomerComment = () => {
  return (
    <div>
      <div className="my-10 py-10 max-w-[1400px] mx-auto">
        <h2 className="text-center text-[24px] font-roboto">
          Khách hàng tin tưởng
        </h2>
        <div className="grid grid-cols-4 gap-x-3 mt-10">
          <div className="p-2 border-[1px] border-gray-200 rounded-md shadow-md">
            <div className="flex gap-x-2">
              <img
                className="w-12 h-11 rounded-full object-cover"
                src={userLogo}
                alt="userLogo"
              />
              <p className="text-[16px] font-roboto">Trần Hà Linh</p>
            </div>
            <p className="text-[16px] font-roboto p-3">
              Sản phẩm rất tươi và đúng như mô tả, ăn vào cảm nhận rõ vị ngọt tự
              nhiên. Giao hàng nhanh, đóng gói kỹ lưỡng. Mình cảm thấy yên tâm
              khi mua nông sản tại đây và chắc chắn sẽ quay lại lần sau.
            </p>
          </div>
          <div className="p-2 border-[1px] border-gray-200 rounded-md shadow-md">
            <div className="flex gap-x-2">
              <img
                className="w-12 h-11 rounded-full object-cover"
                src="/accounts/minhNghia.jpg"
                alt="userLogo"
              />
              <p className="text-[16px] font-roboto">Trần Minh Nghĩa</p>
            </div>
            <p className="text-[16px] font-roboto p-3">
              Sản phẩm rất tươi và đúng như mô tả, ăn vào cảm nhận rõ vị ngọt tự
              nhiên. Giao hàng nhanh, đóng gói kỹ lưỡng. Mình cảm thấy yên tâm
              khi mua nông sản tại đây và chắc chắn sẽ quay lại lần sau.
            </p>
          </div>
          <div className="p-2 border-[1px] border-gray-200 rounded-md shadow-md">
            <div className="flex gap-x-2">
              <img
                className="w-12 h-11 rounded-full object-cover"
                src="/accounts/luuTraMy.jpg"
                alt="userLogo"
              />
              <p className="text-[16px] font-roboto">Lưu Trà My</p>
            </div>
            <p className="text-[16px] font-roboto p-3">
              Sản phẩm rất tươi và đúng như mô tả, ăn vào cảm nhận rõ vị ngọt tự
              nhiên. Giao hàng nhanh, đóng gói kỹ lưỡng. Mình cảm thấy yên tâm
              khi mua nông sản tại đây và chắc chắn sẽ quay lại lần sau.
            </p>
          </div>
          <div className="p-2 border-[1px] border-gray-200 rounded-md shadow-md">
            <div className="flex gap-x-2">
              <img
                className="w-12 h-11 rounded-full object-cover"
                src="/accounts/phuongThuHoang.jpg"
                alt="userLogo"
              />
              <p className="text-[16px] font-roboto">Hoàng Thu Phương</p>
            </div>
            <p className="text-[16px] font-roboto p-3">
              Sản phẩm rất tươi và đúng như mô tả, ăn vào cảm nhận rõ vị ngọt tự
              nhiên. Giao hàng nhanh, đóng gói kỹ lưỡng. Mình cảm thấy yên tâm
              khi mua nông sản tại đây và chắc chắn sẽ quay lại lần sau.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerComment;
