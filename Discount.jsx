import React from "react";
import { Link } from "react-router";

const Discount = () => {
  const images = [
    {
      id: "1",
      link: "https://cdn.dmart.in/images/rwd/banners/curated/1dec24-curated-halfprice-mum.jpg",
    },
    {
      id: "2",
      link: "https://cdn.dmart.in/images/rwd/banners/curated/7feb25-curated-valentine-hp.jpg",
    },
  ];
  return (
    <div className="w-[96vw] flex flex-col gap-6 my-6 mx-auto rounded-md border">
      {images.map((imgs) => {
        return (
          <div key={imgs.id} className="bg-white mx-auto w-[100%]">
            <Link>
              <img src={imgs.link} alt="disImg" className="p-6 w-[100%] rounded-md" />
            </Link>
          </div>
        );
      })}
    </div>
  );
};

export default Discount;
