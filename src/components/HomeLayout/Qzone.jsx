import React from "react";
import img1 from "../../assets/swimming.png";
import img2 from "../../assets/class.png";
import img3 from "../../assets/playground.png";
import img4 from "../../assets/bg.png";

const Qzone = () => {
  return (
    <div className="bg-base-200 mt-15 w-full">
      <h2 className=" font-semibold text-lg p-4">Q-Zone</h2>
      <div className="justify-center flex flex-col items-center">
        <img src={img1} alt="" />
        <img src={img2} alt="" />
        <img src={img3} alt="" />
        <img src={img4} alt="" className="mt-5" />
      </div>
    </div>
  );
};

export default Qzone;
