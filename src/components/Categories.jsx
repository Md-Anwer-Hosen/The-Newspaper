import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

import Loading from "./Loading";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/categories.json")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div>
        <Loading />
      </div>
    );

  return (
    <div>
      <h1>All Categories ({categories.length})</h1>
      <div className="flex flex-col gap-2 mt-5 h-full min-h-screen">
        {categories.map((c) => (
          <NavLink
            key={c.id}
            className={
              "btn bg-white border-none shadow-none hover:bg-base-200 hover:border hover:shadow font-semibold text-accent"
            }
            to={`/categories/${c.id}`}
          >
            {" "}
            {c.name}{" "}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Categories;
