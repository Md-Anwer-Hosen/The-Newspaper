import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import SingleNewsCard from "../components/HomeLayout/SingleNewsCard";

const CategoriesNews = () => {
  const news = useLoaderData();

  const { id } = useParams();

  const [data, setData] = useState([]);

  useEffect(() => {
    const categoryId = Number(id);

    if (categoryId === 0) {
      setData(news);
    } else if (categoryId === 1) {
      const result = news.filter((n) => n.others.id_today_pick === true);
      setData(result);
    } else {
      const result = news.filter((n) => Number(n.category_id) === categoryId);
      setData(result);
    }
  }, [news, id]);

  console.log(data);

  return (
    <div className="mx-2 ">
      <h2 className="text-sm font-semibold border w-fit p-1 rounded-sm ml-6 mb-3 ">
        {" "}
        Total : {data.length} News Found
      </h2>
      {data.map((data) => {
        return <SingleNewsCard data={data}> </SingleNewsCard>;
      })}
    </div>
  );
};

export default CategoriesNews;
