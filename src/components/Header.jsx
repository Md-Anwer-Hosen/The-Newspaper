import React from "react";
import logo from "../assets/logo.png";

const Header = () => {
  const date = new Date();

  const weekday = date.toLocaleDateString("en-US", { weekday: "long" });
  const month = date.toLocaleDateString("en-US", { month: "long" });
  const day = date.getDate();
  const year = date.getFullYear();

  return (
    <div className="text-center flex items-center justify-center flex-col mt-7">
      <div>
        <img className="w-[450px]" src={logo} alt="logo image" />
        <p className="mt-3 text-accent">Journalism Without Fear or Favour</p>

        <p className="mt-3 text-accent text-sm">
          <span className="text-gray-600 font-semibold"> {weekday} </span>,{" "}
          {month} {day}, {year}
        </p>
      </div>
    </div>
  );
};

export default Header;
