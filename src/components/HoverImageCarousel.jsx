import React, { useState } from "react";

function HoverImageCarousel() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      className="w-full h-full bg-white relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="flex h-full"
        style={{
          animationName: "scroll",
          animationDuration: "10s",
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          animationPlayState: isPaused ? "paused" : "running",
        }}
      >
        {[1, 2, 3, 4, 1, 2, 3, 4].map((item, index) => (
          <div key={index} className="min-w-full h-full shrink-0">
            <img
              alt=""
              src="/pic_01.png"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
}

export default HoverImageCarousel;
