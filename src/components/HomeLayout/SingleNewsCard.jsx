import React from "react";
import { Link } from "react-router";

const SingleNewsCard = ({ data }) => {
  const { title, image_url, details, rating, total_view, author, id } =
    data || {};

  const published = new Date(author?.published_date).toLocaleDateString();

  return (
    <div
      className=" mx-auto bg-white rounded-sm   border border-base-200 mb-3 "
      tabIndex={-1}
    >
      {/* Author Section */}
      <div className="flex items-center gap-3 mb-3">
        <div className="bg-base-200 w-full p-3 rounded-sm">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-12 h-12 rounded-full object-cover"
            draggable="false"
          />
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">
              {author?.name}
            </h3>
            <p className="text-xs text-gray-500">{published}</p>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-900 leading-tight mb-3">
          {title}
        </h2>

        {/* Thumbnail */}
        <img
          src={image_url}
          alt={title}
          className="w-full rounded-lg object-cover mb-4"
          draggable="false"
        />

        {/* Details */}
        <p className="text-gray-600 text-sm leading-relaxed">
          {details?.slice(0, 200)}...
        </p>

        {/* Read More */}

        <Link
          className="text-red-500 font-semibold  text-sm hover:underline mt-2  "
          to={`/news-details/${id}`}
        >
          Read More
        </Link>

        <div className=" text-base-200">
          <hr />
        </div>

        {/* Footer (Rating + Views) */}
        <div className="flex justify-between items-center mt-4 text-gray-600">
          {/* Rating */}
          <div className="flex items-center">
            {/* Five Stars */}
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                xmlns="http://www.w3.org/2000/svg"
                fill="#fbbf24"
                viewBox="0 0 24 24"
                className="w-5 h-5"
              >
                <path d="M12 .587l3.668 7.431L23.4 9.748l-5.6 5.458L19.335 24 12 19.897 4.665 24l1.535-8.794L.6 9.748l7.732-1.73L12 .587z" />
              </svg>
            ))}
            <span className="font-bold ml-2">{rating?.number}.0</span>
          </div>

          {/* Views */}
          <div className="flex items-center gap-1 text-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="gray"
              viewBox="0 0 24 24"
              className="w-5 h-5"
            >
              <path d="M12 5c-7 0-11 7-11 7s4 7 11 7 11-7 11-7-4-7-11-7zm0 12c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5z" />
            </svg>
            <span>{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleNewsCard;
