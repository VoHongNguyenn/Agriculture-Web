import React from "react";

const Partner = () => {
  return (
    <div>
      <div>
        <h2 className="text-[38px] font-semibold text-center text-[#334B35]">
          Đối tác uy tín
        </h2>
        <div className="mt-5 grid grid-cols-5 gap-x-3">
          <div>
            <img
              src="/provider/congTy1.jpg"
              alt="congTy1"
              className="h-[200px] object-cover"
            />
          </div>
          <div>
            <img
              src="/provider/congTy2.jpg"
              alt="congTy2"
              className="h-[200px] object-cover"
            />
          </div>
          <div>
            <img
              src="/provider/congTy3.jpg"
              alt="congTy3"
              className="h-[200px] object-cover"
            />
          </div>
          <div>
            <img
              src="/provider/congTyPhuongAnh.jpg"
              alt="congTy4"
              className="h-[200px] object-cover"
            />
          </div>
          <div>
            <img
              src="/provider/hoaQuaPhuMy.jpg"
              alt="congTy4"
              className="h-[200px] object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Partner;
