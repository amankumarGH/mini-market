import React from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Link } from "react-router";

const ProductCategory = () => {
  const productList = [
    {
      id: "1",
      name: "Dairy",
      image:
        "https://cdn.dmart.in/images/rwd-mobile/banners/cards/1may23-popularcat-dairy.png",
      slug: "dairy",
    },
    {
      id: "2",
      name: "Tea",
      image:
        "https://cdn.dmart.in/images/rwd-mobile/banners/cards/12sept23-popularcat-tea1.png",
      slug: "tea",
    },
    {
      id: "3",
      name: "Soft Drinks",
      image:
        "https://cdn.dmart.in/images/rwd-mobile/banners/cards/12sept23-popularcat-softdrinks.png",
      slug: "soft-drinks",
    },
    {
      id: "4",
      name: "Cleaners",
      image:
        "https://cdn.dmart.in/images/rwd-mobile/banners/cards/1oct24-popularcat-cleaners.png",
      slug: "cleaners",
    },
    {
      id: "5",
      name: "Bath Soaps",
      image:
        "https://cdn.dmart.in/images/rwd-mobile/banners/cards/12jan24-popularcat-soaps.png",
      slug: "bath-soaps",
    },
    {
      id: "6",
      name: "Toothpaste",
      image:
        "https://cdn.dmart.in/images/rwd-mobile/banners/cards/12sept23-popularcat-toothpaste.png",
      slug: "toothpaste",
    },
    {
      id: "7",
      name: "Shampoos",
      image:
        "https://cdn.dmart.in/images/rwd-mobile/banners/cards/12jan24-popularcat-shampoos.png",
      slug: "shampoos",
    },
    {
      id: "8",
      name: "Pooja Needs",
      image:
        "https://cdn.dmart.in/images/rwd-mobile/banners/cards/16jan23-popularcat-poojaneeds.png",
      slug: "pooja-needs",
    },
    {
      id: "9",
      name: "Towels",
      image:
        "https://cdn.dmart.in/images/rwd-mobile/banners/cards/1apr24-popularcat-towels.png",
      slug: "towels",
    },
    {
      id: "10",
      name: "Bath Utility",
      image:
        "https://cdn.dmart.in/images/rwd-mobile/banners/cards/1apr24-popularcat-bathroom.png",
      slug: "bath-utility",
    },
    {
      id: "11",
      name: "Coffee",
      image:
        "https://cdn.dmart.in/images/rwd-mobile/banners/cards/12jan24-popularcat-coffee.png",
      slug: "coffee",
    },
  ];
  return (
    <div className="mt-4 w-[96vw] flex flex-col border mx-auto p-6 rounded-sm shadow-md bg-white">
      <h1 className="font-semibold">Popular Categories</h1>
      <div className="mt-4">
        <Swiper
          modules={[Navigation]}
          spaceBetween={50}
          slidesPerView={10}
          navigation
        >
          {productList.map((image) => {
            return (
              <SwiperSlide key={image.id}>
                <div className="flex gap-8 flex-col items-center">
                  <Link>
                    <img
                      src={image.image}
                      alt="img"
                      className="border rounded-md"
                    />
                  </Link>
                  <span className="text-sm font-medium">{image.name}</span>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
};

export default ProductCategory;
