import React from "react";
import Button from "../components/customs/Button";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="w-screen h-screen bg-black text-white p-8 flex flex-col gap-2 items-center">
      <h1>Content</h1>
      <div className=" flex flex-col gap-4">
        <Link to="/hoverlab">
          <Button>Hover Lab</Button>
        </Link>
        <Link to="/navbarlab">
          <Button>Navbar Lab</Button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
