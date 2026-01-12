import React from "react";

function Button({ children }) {
  return (
    <div className="p-4 bg-gray-300 text-black text-sm rounded-md flex justify-center items-center hover:contrast-75 transition-all duration-300">
      {children}
    </div>
  );
}

export default Button;
