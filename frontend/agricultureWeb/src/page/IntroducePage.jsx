import React from "react";
import { Link } from "react-router-dom";
import {
  iconCamKetChatLuong,
  iconChatLuongHaoHan,
  iconDaDangChungLoai,
  iconDamBaoNguonGoc,
  iconDichVuChuyenNghiep,
  introduction,
  khachHangTinTuong1,
  khachHangTinTuong2,
  khachHangTinTuong3,
} from "../assets";

const IntroducePage = () => {
  return (
    <div>
      <div className="max-w-screen-xl mx-auto">
        <div className="flex items-center justify-start gap-2 text-xl font-serif">
          <Link to="/">
            <h2>Trang chủ</h2>
          </Link>
          <span>/</span>
          <h2 className="text-green-700 font-bold">Giới thiệu</h2>
        </div>
        <div className="flex gap-3 w-full mt-10">
          <div className="w-1/2">
            <h2 className="font-bold text-3xl mb-4 tracking-wide text-green-600">
              Về chúng tôi
            </h2>
            <p className="text-[18px] font-roboto">
              MonaFresh là thương hiệu bán hàng nông sản chất lượng cao, với đa
              dạng sản phẩm phục vụ mọi nhu cầu: Trái cây, nước ép, rau củ, mứt.
              Chúng tôi hướng đến một cộng đồng sống khoẻ, sống lành mạnh với đa
              dạng dòng sản phẩm từ trái cây, rau củ,... Thành lập từ năm 2023,
              chúng tôi tự hào đã cung cấp mật ong tươi ngon, đảm bảo nguồn gốc
              xuất xứ tới bàn ăn của 8,000 khách hàng và hơn 200 đối tác doanh
              nghiệp trên cả nước
            </p>
            <div className="w-full grid grid-cols-3 mt-8">
              <div>
                <h2 className="text-4xl text-green-700 font-bold">1000 +</h2>
                <h3 className="text-xl font-semibold">Sản phẩm chất lượng</h3>
              </div>
              <div>
                <h2 className="text-4xl text-blue-700 font-bold">8000 +</h2>
                <h3 className="text-xl font-semibold">Khách hàng</h3>
              </div>
              <div>
                <h2 className="text-4xl text-red-700 font-bold">200 +</h2>
                <h3 className="text-xl font-semibold">Đối tác doanh nghiệp</h3>
              </div>
            </div>
          </div>
          <div className="w-1/2">
            <img
              src={introduction}
              className="object-cover rounded-sm border-[1px] border-green-600 shadow-lg"
              alt="Giới thiệu"
            />
          </div>
        </div>
        <div className="flex gap-3 items-center justify-center border-[1px] border-green-700 rounded-xl mt-12">
          <div>
            <img src={iconCamKetChatLuong} alt="Cam kết chất" />
          </div>
          <div className="mt-14 p-2 ">
            <h2 className="text-4xl mt-5 ml-16 font-semibold text-[#16C47F]">
              Cam kết của chúng tôi
            </h2>
            <div className="my-3">
              <div className="flex items-center gap-6">
                <img src={iconChatLuongHaoHan} alt="iconChatLuongHaoHan" />
                <h2 className="text-2xl mt-5 font-roboto">
                  Chất lượng hảo hạng
                </h2>
              </div>
              <p className="text-[18px] font-roboto ml-16 mt-3">
                Tuyển chọn kỹ càng, mang đến chất lượng nông sản tốt nhất, ngon
                nhất cho quý khách hàng.
              </p>
            </div>
            <div className="my-3">
              <div className="flex items-center gap-6">
                <img src={iconDamBaoNguonGoc} alt="iconDamBaoNguonGoc" />
                <h2 className="text-2xl mt-5 font-roboto">Nguồn gốc rõ ràng</h2>
              </div>
              <p className="text-[18px] font-roboto ml-16 mt-3">
                Tuyển chọn kỹ càng, mang đến chất lượng nông sản tốt nhất, ngon
                nhất cho quý khách hàng.
              </p>
            </div>
            <div className="my-3">
              <div className="flex items-center gap-6">
                <img src={iconDaDangChungLoai} alt="iconDaDangChungLoai" />
                <h2 className="text-2xl mt-5 font-roboto">
                  Đa dạng chủng loại
                </h2>
              </div>
              <p className="text-[18px] font-roboto ml-16 mt-3">
                Tuyển chọn kỹ càng, mang đến chất lượng nông sản tốt nhất, ngon
                nhất cho quý khách hàng.
              </p>
            </div>
            <div className="my-3">
              <div className="flex items-center gap-6">
                <img
                  src={iconDichVuChuyenNghiep}
                  alt="iconDichVuChuyenNghiep"
                />
                <h2 className="text-2xl mt-5 font-roboto">
                  Dịch vụ chuyên nghiệp
                </h2>
              </div>
              <p className="text-[18px] font-roboto ml-16 mt-3">
                Tuyển chọn kỹ càng, mang đến chất lượng nông sản tốt nhất, ngon
                nhất cho quý khách hàng.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-20 w-full">
          <h2 className="text-4xl font-bold font-roboto text-[#008001] text-center mb-10">
            Khách hàng tin tưởng
          </h2>
          <div className="flex items-center justify-center gap-3">
            <img
              className="object w-1/3 h-full shadow-xl border-[1px]"
              src={khachHangTinTuong1}
              alt="Khach Hang tin tưởng"
            />
            <img
              className="object w-1/3 h-full shadow-xl border-[1px]"
              src={khachHangTinTuong2}
              alt="Khach Hang tin tưởng"
            />
            <img
              className="object w-1/3 h-full shadow-xl border-[1px]"
              src={khachHangTinTuong3}
              alt="Khach Hang tin tưởng"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntroducePage;
