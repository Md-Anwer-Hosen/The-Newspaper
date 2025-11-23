import React from "react";
import Marquee from "react-fast-marquee";

const LatestNews = () => {
  return (
    <div className="p-5 bg-base-200 flex  items-center mt-8">
      <button className="btn btn-secondary">Latest</button>{" "}
      <Marquee speed={50} gradient={false} direction="left">
        <p className="ml-2">
          Match Highlights: Germany vs Spain — as it happened ! Match
          Highlights: Germany vs Spain as...
        </p>
      </Marquee>
    </div>
  );
};

export default LatestNews;
