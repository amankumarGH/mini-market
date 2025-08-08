import React, { useState } from "react";
import { FaLocationDot } from "react-icons/fa6";
import { FaAngleDown } from "react-icons/fa";
import { CiStopwatch } from "react-icons/ci";
import { VscAccount } from "react-icons/vsc";
import { IoNotifications } from "react-icons/io5";
import { FaShoppingCart } from "react-icons/fa";
import { RxHamburgerMenu } from "react-icons/rx";
import { Link } from "react-router";

const Navbar = () => {
  const categoryList = [
    {
      id: "1",
      name: "Ready To Cook",
      link: "#",
    },
    {
      id: "2",
      name: "Home Appliances",
      link: "#",
    },
    {
      id: "3",
      name: "Cookware",
      link: "#",
    },
    {
      id: "4",
      name: "Serveware",
      link: "#",
    },
    {
      id: "5",
      name: "Cleaners",
      link: "#",
    },
    {
      id: "6",
      name: "Detergent & Fabric Care",
      link: "#",
    },
  ];

  const [searchItem, setSearchItem] = useState("");

  return (
    //fixed z-50 top-0 w-full
    <div className=" bg-white shadow-md sticky">
      {/* upper */}

      <div className="flex items-center place-content-between border-b border-gray-400 flex-wrap">
        {/* {1st div } */}
        <div className="flex items-center">
          <Link to="/">
            <img
              src="/imagesLogo.png"
              alt="Logo"
              className="w-[160px] px-4 ml-3"
            />
          </Link>
          <div className="flex flex-col items-center bg-[#f2f6ff] py-2 px-4 rounded-tl-2xl rounded-br-2xl">
            <div className="flex items-center gap-1">
              <FaLocationDot className="text-green-500" />
              <span>854331</span>
              <FaAngleDown />
            </div>
            <span className="font-semibold text-gray-500">Location</span>
          </div>
          <div className="p-2 grid gap-2">
            <p className="text-xs">
              Earliest{" "}
              <span className="text-green-500 font-semibold">
                Home Delivery
              </span>{" "}
              available
            </p>
            <p className="flex items-center gap-1 font-semibold text-xs">
              <CiStopwatch className="text-yellow-400 font-semibold text-sm" />
              Tomorrow 07:00 AM - 10:00 AM
            </p>
          </div>
        </div>

        {/* 2nd div */}
        <div className="flex items-center">
          <input
            type="search"
            placeholder="Search here..."
            name="search"
            value={searchItem}
            onChange={(e) => setSearchItem(e.target.value)}
            className="border-2 outline-none text-sm shadow-md border-gray-300 rounded-sm px-4 py-2 w-[30vw]"
          />
          <button className="uppercase font-bold px-4 py-3 -ml-1 text-xs shadow-md bg-green-600 text-white rounded-sm">
            Search
          </button>
        </div>

        {/* // 3rd div  */}
        <div className="font-semibold p-2">
          <div className="flex items-center gap-2">
            <VscAccount className="text-2xl text-green-500 " />
            <Link className="text-sm">Sign in / Register</Link>
          </div>
        </div>

        {/* 4th div */}
        <div className="flex  gap-12 mr-10">
          <IoNotifications className="text-3xl text-green-500 " />
          <div className="flex gap-2">
            <div className="relative">
              <span className="absolute -top-2 -left-2 text-xs text-black bg-yellow-400 px-[6px] rounded-full font-bold">
                5
              </span>
              <FaShoppingCart className="text-3xl text-green-500 " />
            </div>
            <span className="text-sm text-black font-bold place-content-end">
              {`\u20B9`}45
            </span>
          </div>
        </div>
      </div>

      {/* lower nav */}

      <div className="flex shadow-2xl">
        <div className="border-r flex items-center gap-1 p-3 w-[14vw] border-gray-300">
          <RxHamburgerMenu className="text-2xl " />
          <span className="text-sm font-medium text-gray-700">
            All Categories
          </span>
        </div>
        <div className="flex gap-6 items-center px-4 flex-wrap">
          {categoryList.map((list) => {
            return (
              <div
                key={list.id}
                className="hover:underline text-gray-700 font-medium text-sm"
              >
                <Link to={list.link}>
                  {list.name}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
