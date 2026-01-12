import React, { useEffect, useState } from "react";

export function NavbarPop({ scrollRef }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [bounce, setBounce] = useState(false);

  useEffect(() => {
    const scrollContainer = scrollRef?.current;

    const handleScroll = () => {
      const scrolled = scrollContainer.scrollTop > 0;
      if (scrolled !== isScrolled) {
        setIsScrolled(scrolled);
        setBounce(true);
        setTimeout(() => setBounce(false), 500);
      }
    };

    scrollContainer?.addEventListener("scroll", handleScroll);

    return () => {
      scrollContainer?.removeEventListener("scroll", handleScroll);
    };
  }, [scrollRef, isScrolled]);

  return (
    <div
      className={`sticky top-0 w-full h-16 p-4 flex justify-between items-center z-10 transition-all duration-300
        ${
          isScrolled
            ? "bg-gray-900 text-white shadow-lg"
            : "bg-gray-300 text-black"
        }
        ${bounce ? "animate-pop" : ""}
      `}
    >
      <style>{`
        @keyframes pop {
  0% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-4px) scale(1.01);
  }
  100% {
    transform: translateY(0) scale(1);
  }
}

.animate-pop {
  animation: pop 0.3s ease-out;
}
      `}</style>
      Navbar
    </div>
  );
}

export function NavbarScale({ scrollRef }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [bounce, setBounce] = useState(false);

  useEffect(() => {
    const scrollContainer = scrollRef?.current;

    const handleScroll = () => {
      const scrolled = scrollContainer.scrollTop > 0;
      if (scrolled !== isScrolled) {
        setIsScrolled(scrolled);
        setBounce(true);
        setTimeout(() => setBounce(false), 500);
      }
    };

    scrollContainer?.addEventListener("scroll", handleScroll);

    return () => {
      scrollContainer?.removeEventListener("scroll", handleScroll);
    };
  }, [scrollRef, isScrolled]);

  return (
    <div
      className={`sticky top-0 w-full h-16 p-4 flex justify-between items-center z-10 transition-all duration-300
        ${
          isScrolled
            ? "bg-gray-900 text-white shadow-lg"
            : "bg-gray-300 text-black"
        }
        ${bounce ? "animate-scale-bounce" : ""}
      `}
    >
      <style>{`
        @keyframes scale-bounce {
  0% {
    transform: scaleY(1);
  }
  30% {
    transform: scaleY(0.95);
  }
  60% {
    transform: scaleY(1.02);
  }
  100% {
    transform: scaleY(1);
  }
}

.animate-scale-bounce {
  animation: scale-bounce 0.3s ease-out;
  transform-origin: top;
}
      `}</style>
      Navbar
    </div>
  );
}

export function NavbarBounce({ scrollRef }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [bounce, setBounce] = useState(false);

  useEffect(() => {
    const scrollContainer = scrollRef?.current;

    const handleScroll = () => {
      const scrolled = scrollContainer.scrollTop > 0;
      if (scrolled !== isScrolled) {
        setIsScrolled(scrolled);
        setBounce(true);
        setTimeout(() => setBounce(false), 500);
      }
    };

    scrollContainer?.addEventListener("scroll", handleScroll);

    return () => {
      scrollContainer?.removeEventListener("scroll", handleScroll);
    };
  }, [scrollRef, isScrolled]);

  return (
    <div
      className={`sticky top-0 w-full h-16 p-4 flex justify-between items-center z-10 transition-all duration-300
        ${
          isScrolled
            ? "bg-gray-900 text-white shadow-lg"
            : "bg-gray-300 text-black"
        }
        ${bounce ? "animate-bounce-once" : ""}
      `}
    >
      <style>{`
        @keyframes bounce-once {
  0% {
    transform: translateY(0);
  }
  30% {
    transform: translateY(-8px);
  }
  50% {
    transform: translateY(4px);
  }
  70% {
    transform: translateY(-2px);
  }
  100% {
    transform: translateY(0);
  }
}

.animate-bounce-once {
  animation: bounce-once 0.4s ease-out;
}
      `}</style>
      Navbar
    </div>
  );
}
