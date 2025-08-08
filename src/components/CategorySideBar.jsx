import React, { useState } from "react";
import { categoryArray } from "../constant/data.js";
import { Link } from "react-router";

const CategorySideBar = () => {
  const [isOpen, setisOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(0);

  return (
    <div className="w-[14vw] bg-white border-r border-gray-400 ">
      <h3 className="text-sm font-bold p-5 py-3 border-b border-gray-400">
        Packaged Food
      </h3>
      <ul>
        {categoryArray.map((category) => {
          return (
            <div key={category.id}>
              <li
                className="p-3 px-5 border-b border-gray-400 text-gray-500 cursor-pointer"
                onClick={() => {
                  setSelectedCategory(category.id);
                  setisOpen(!isOpen);
                }}
              >
                {category.mCatgory} ({category.totalCount})
              </li>
              {isOpen &&
                selectedCategory === category.id &&
                category.sCategories.map((scategory) => {
                  return (
                    <Link
                      to={scategory.link}
                      key={scategory.id}
                      className="flex"
                    >
                      {scategory.name}
                    </Link>
                  );
                })}
            </div>
          );
        })}
      </ul>
    </div>
  );
};

export default CategorySideBar;
