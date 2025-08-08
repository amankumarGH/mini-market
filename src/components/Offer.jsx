import React from "react";
import { Link } from "react-router";

const Offer = ({ image }) => {
  return (
    <div className="w-[96vw] flex flex-col gap-6 my-6 mx-auto rounded-md border bg-white p-6">
      <Link>
        <img src={image} alt="image" className="w-full rounded-md"/>
      </Link>
    </div>
  );
};

export default Offer;
