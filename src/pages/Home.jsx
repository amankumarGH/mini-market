import React from "react";
import Navbar from "../components/Navbar";
import ImageCarousal from "../components/ImageCarousal";
import ProductCategory from "../components/ProductCategory";
import Offer from "../components/Offer";
import JustReleased from "../components/JustReleased";

const Home = () => {
  return (
    <>
      <Navbar />
      <ImageCarousal />
      <ProductCategory />
      <Offer
        image={
          "https://cdn.dmart.in/images/rwd/banners/curated/1dec24-curated-halfprice-mum.jpg"
        }
      />
      <Offer
        image={
          "https://cdn.dmart.in/images/rwd/banners/curated/7feb25-curated-valentine-hp.jpg"
        }
      />
      <JustReleased/>
    </>
  );
};

export default Home;
