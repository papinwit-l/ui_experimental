import React from "react";
import HoverImageCarousel from "../components/HoverImageCarousel";

function HoverLab() {
  return (
    <div className="w-screen h-screen bg-black text-white">
      <div className="grid grid-cols-4 grid-rows-3 gap-4 p-4 w-full h-full">
        <div className="w-full h-full bg-white relative overflow-hidden">
          <div className="bg-yellow-700 w-full h-[200%] translate-y-[0%] hover:-translate-y-[50%] flex flex-col justify-end transition-all duration-300">
            <div className=" bg-slate-700 h-[25%] w-full">Hover me</div>
          </div>
        </div>

        <div className="w-full h-full bg-white relative overflow-hidden">
          <div className="w-full h-full bg-red-500 opacity-0 hover:opacity-20 transition-all duration-300"></div>
        </div>

        <div className="w-full h-full bg-white relative overflow-hidden">
          <div className="w-full h-full opacity-0 hover:opacity-50 transition-all duration-300 bg-[url(/pic_01.png)] bg-cover bg-center"></div>
        </div>

        <div className="w-full h-full bg-white relative overflow-hidden">
          <div className="w-[400%] h-full flex hover:-translate-x-[75%] transition-all duration-4000">
            {[1, 2, 3, 4].map((item, index) => (
              <div key={index} className="w-full h-full">
                <img
                  alt=""
                  src="/pic_01.png"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <HoverImageCarousel />
      </div>
    </div>
  );
}

export default HoverLab;
