import React from "react";
import NavbarPage01 from "../components/navbar_lab/NavbarPage01";
import NavbarPage02 from "../components/navbar_lab/NavbarPage02";
import NavbarPage03 from "../components/navbar_lab/NavbarPage03";

function NavbarLab() {
  return (
    <div className="w-screen min-h-screen bg-black text-white p-8 grid grid-cols-3 gap-8">
      <NavbarPage01 />
      <NavbarPage02 />
      <NavbarPage03 />
    </div>
  );
}

export default NavbarLab;
