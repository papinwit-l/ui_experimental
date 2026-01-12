import React, { useRef } from "react";
import { NavbarPop } from "./Navbar";

function NavbarPage01() {
  const scrollRef = useRef(null);

  return (
    <div className="w-full h-full relative">
      <div
        ref={scrollRef}
        className="absolute inset-0 bg-gray-700 flex flex-col overflow-y-auto custom-scrollbar"
      >
        <div className="relative">
          {/* Navbar */}
          <NavbarPop scrollRef={scrollRef} />

          {/* Hero Banner */}
          <div className="w-full aspect-video bg-gray-800 ">Hero Banner</div>

          {/* Blank div */}
          <div className="w-full h-screen"></div>
        </div>
      </div>
    </div>
  );
}

export default NavbarPage01;
