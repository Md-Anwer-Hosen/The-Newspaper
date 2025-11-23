import React, { useState, useEffect } from "react";
import { NavLink } from "react-router";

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
        <span className="loading loading-bars loading-xl"></span>
      </div>
    );

  return (
    <div>
      <h1>All Categories ({categories.length})</h1>
      <div className="flex flex-col gap-2 mt-5 h-full">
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
