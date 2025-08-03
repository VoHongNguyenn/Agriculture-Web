import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaHome,
  FaCcVisa,
  FaGooglePay,
  FaCcPaypal,
} from "react-icons/fa";
import { FaSquareTwitter } from "react-icons/fa6";
import { ImGithub } from "react-icons/im";
import { MdLocationOn } from "react-icons/md";
import { BsPersonFill, BsPaypal } from "react-icons/bs";
import { RiBankCardFill } from "react-icons/ri";

const Footer = () => {
  return (
    <div className="bg-[#2c3640] text-[#949494] py-12 font-titleFont">
      <div className="max-w-screen-xl mx-auto grid grid-cols-4">
        <div className="flex flex-col gap-7">
          {/* <img
        className="w-32 h-20 object-cover"
        src={logoLight}
        alt="LogoLight"
      /> */}
          <p className="text-2xl font-semibold text-white mb-4">Liên lạc</p>
          <p className="text-white text-sm tracking-wide">Võ Hồng Nguyên</p>
          {/* <img className="w-56" src={paymentLogo} alt="Paymnt logo" /> */}
          <div className="flex gap-x-5 text-gray-500 text-xl">
            <FaCcVisa className="hover:text-white duration-300 cursor-pointer" />
            <FaSquareTwitter className="hover:text-white duration-300 cursor-pointer" />
            <FaGooglePay className="hover:text-white duration-300 cursor-pointer" />
            <FaCcPaypal className="hover:text-white duration-300 cursor-pointer" />
            <RiBankCardFill className="hover:text-white duration-300 cursor-pointer" />
          </div>
          <div className="flex gap-5 text-lg text-gray-500">
            <ImGithub className="hover:text-white duration-300 cursor-pointer" />
            <FaFacebookF className="hover:text-white duration-300 cursor-pointer" />
            <FaInstagram className="hover:text-white duration-300 cursor-pointer" />
            <FaTwitter className="hover:text-white duration-300 cursor-pointer" />
            <FaYoutube className="hover:text-white duration-300 cursor-pointer" />
          </div>
        </div>
        {/* locate */}
        <div>
          <h2 className="text-2xl font-semibold text-white mb-4">locate us</h2>
          <div className="text-base flex flex-col gap-2">
            <p>MBD, Ruwi, Muscat-Oman</p>
            <p>Mobile: 00968 97859628</p>
            <p>Phone: 00968 24769821</p>
            <p>e-mail: bazar@gmail.com</p>
          </div>
        </div>
        {/* Profile */}
        <div>
          <h2 className="text-2xl font-semibold text-white mb-4">Profile</h2>
          <div className="flex flex-col text-base gap-2">
            <p className="flex items-center gap-3 hover:text-white duration-300 cursor-pointer">
              <span>
                <BsPersonFill />
              </span>
              my account
            </p>
            <p className="flex items-center gap-3 hover:text-white duration-300 cursor-pointer">
              <span className="text-lg">
                <BsPaypal />
              </span>
              checkout
            </p>
            <p className="flex items-center gap-3 hover:text-white duration-300 cursor-pointer">
              <span className="text-lg">
                <FaHome />
              </span>
              order tracking
            </p>
            <p className="flex items-center gap-3 hover:text-white duration-300 cursor-pointer">
              <span className="text-lg">
                <MdLocationOn />
              </span>
              help & support
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <input
            className="bg-transparent border px-4 py-2 text-sm"
            type="text"
            placeholder="Email"
          />
          <button
            className="text-sm border text-white border-t-0 hover:bg-gray-900 active:bg-white 
                      active:text-black"
          >
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default Footer;
