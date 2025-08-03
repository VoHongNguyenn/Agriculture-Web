import React, { useState } from "react";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi2";
import {
  organic2_slider1,
  organic2_slider2,
  organic2_slider3,
  organic2_slider4,
  organic2_slider5,
  organic2_slider6,
  bannerVertical1,
  bannerVertical2,
  bannerVertical3,
} from "../assets";

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const data = [
    organic2_slider6,
    organic2_slider1,
    organic2_slider2,
    organic2_slider3,
    organic2_slider4,
    organic2_slider5,
  ];

  const prevSlide = () => {
    setCurrentSlide(currentSlide === 0 ? 5 : (prev) => prev - 1);
  };

  const nextSlide = () => {
    setCurrentSlide(currentSlide === 5 ? 0 : (prev) => prev + 1);
  };

  return (
    <div>
      <div className="flex gap-x-3">
        {/* slider */}
        <div className="w-[70%] border-[1px] border-slate-200 overflow-hidden">
          <div className="w-full h-[550px] relative">
            <div
              className="flex transition-transform duration-1000"
              style={{
                width: `${data.length * 100}%`,
                transform: `translateX(-${
                  currentSlide * (100 / data.length)
                }%)`,
              }}
            >
              {data.map((imgSrc, index) => (
                <img
                  key={index}
                  className="w-full h-full object-cover flex-shrink-0"
                  style={{ width: `${100 / data.length}%` }} // Cần thiết để giữ ảnh đúng tỉ lệ
                  src={imgSrc}
                  alt={`Slide ${index}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="absolute w-fit left-0 right-0 mx-auto flex gap-8 bottom-44 z-10">
              <div
                onClick={prevSlide}
                className="w-14 h-12 border-[1px] border-gray-700 flex items-center justify-center 
                      hover:cursor-pointer hover:bg-gray-700
                      hover:text-white active:bg-gray-900 duration-300"
              >
                <HiArrowLeft />
              </div>
              <div
                onClick={nextSlide}
                className="w-14 h-12 border-[1px] border-gray-700 flex items-center justify-center 
                      hover:cursor-pointer hover:bg-gray-700
                      hover:text-white active:bg-gray-900 duration-300"
              >
                <HiArrowRight />
              </div>
            </div>
          </div>
        </div>
        {/* các thẻ trang trí bên cạnh */}
        <div className="w-[30%] px-2 ">
          <div className="border-[1px] border-slate-200">
            <img
              className="w-full h-[180px] object-cover mb-2"
              src={bannerVertical1}
              alt="BannerVertical1"
            />
          </div>
          <div className="border-[1px] border-slate-200">
            <img
              className="w-full h-[180px] object-cover mb-2"
              src={bannerVertical2}
              alt="BannerVertical2"
            />
          </div>
          <div className="border-[1px] border-slate-200">
            <img
              className="w-full h-[180px] object-cover"
              src={bannerVertical3}
              alt="BannerVertical3"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
