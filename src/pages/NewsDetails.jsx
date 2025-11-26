import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import Header from "../components/Header";
import SocialLogin from "../components/HomeLayout/SocialLogin";
import NewsDetailsCard from "../components/NewsDetailsCard";

const NewsDetails = () => {
  const [news, setNews] = useState({});

  const data = useLoaderData();
  const { id } = useParams();

  useEffect(() => {
    const singleNews = data.find((n) => n.id == id);
    setNews(singleNews);
  }, [data, id]);

  return (
    <div className="max-w-11/12 mx-auto">
      <div>
        <Header />
      </div>
      <div className="grid grid-cols-12 mt-10">
        <div className="col-span-10">
          <NewsDetailsCard news={news}></NewsDetailsCard>
        </div>
        <div className=" col-span-2 w-full">
          <SocialLogin />{" "}
        </div>
      </div>
    </div>
  );
};

export default NewsDetails;
