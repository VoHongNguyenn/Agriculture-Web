import React from "react";
import {
  iconDaDangChungLoai,
  iconSanPhamTuoiNgon,
  iconNguonGocRoRang,
  deliveryTruck,
} from "../assets";

const Difference = () => {
  return (
    <div>
      <div className="my-10">
        <h2 className="text-[28px] font-roboto text-center">
          Điều tạo nên sự khác biệt của chúng tôi
        </h2>
        <div className="mt-5 flex gap-x-4 items-center justify-between">
          <div className="flex gap-x-3">
            <div>
              <img
                className="w-20 h-20 object-cover"
                src={iconDaDangChungLoai}
                alt="iconDaDangChungLoai"
              />
            </div>
            <p className="text-xl font-roboto">Đa dạng chủng loại</p>
          </div>
          <div className="flex gap-x-3">
            <div>
              <img
                className="w-20 h-20 object-cover"
                src={iconSanPhamTuoiNgon}
                alt="iconSanPhamTuoiNgon"
              />
            </div>
            <p className="text-xl font-roboto">Sản phẩm tươi ngon</p>
          </div>
          <div className="flex gap-x-3">
            <div>
              <img
                className="w-20 h-20 object-cover"
                src={iconNguonGocRoRang}
                alt="iconNguonGocRoRang"
              />
            </div>
            <p className="text-xl font-roboto">Nguồn gốc rõ ràng</p>
          </div>
          <div className="flex gap-x-3">
            <div>
              <img
                className="w-20 h-20 object-cover"
                src={deliveryTruck}
                alt="iconNguonGocRoRang"
              />
            </div>
            <p className="text-xl font-roboto">Vận chuyển nhanh chóng</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Difference;
