import React from "react";
import { Link } from "react-router";

const NewsDetailsCard = ({ news }) => {
  return (
    <div>
      <div className=" bg-white shadow-md rounded-lg p-5 mx-10 ">
        <img
          src={news.image_url}
          alt={news.title}
          className="w-full object-cover rounded-md"
        />

        <h2 className="text-xl font-semibold mt-4 leading-snug">
          {news.title}
        </h2>

        <p className="text-gray-700 mt-3 text-justify mb-5">{news.details}</p>

        <Link
          to={`/categories/${news.category_id}`}
          className=" w-fit px-5 bg-red-500 text-white py-2 rounded-md hover:bg-red-600"
        >
          {" "}
          All news in this category{" "}
        </Link>
      </div>
    </div>
  );
};

export default NewsDetailsCard;
