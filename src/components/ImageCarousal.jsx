import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import "swiper/css/autoplay";

const ImageCarousal = () => {
  const images = [
    {
      id: "1",
      link: "https://www.dmart.in/_next/image?url=https%3A%2F%2Fcdn.dmart.in%2Fimages%2Frwd%2Fbanners%2Fhmpg%2F1dec24-crsl-ds-mum.jpg&w=1920&q=75",
    },
    {
      id: "2",
      link: "https://www.dmart.in/_next/image?url=https%3A%2F%2Fcdn.dmart.in%2Fimages%2Frwd%2Fbanners%2Fhmpg%2F1oct24-crsl-dg-mum.jpg&w=1920&q=75",
    },
    {
      id: "3",
      link: "https://www.dmart.in/_next/image?url=https%3A%2F%2Fcdn.dmart.in%2Fimages%2Frwd%2Fbanners%2Fhmpg%2F1aug24-crsl-womenscorner1.jpg&w=1920&q=75",
    },
    {
      id: "4",
      link: "https://www.dmart.in/_next/image?url=https%3A%2F%2Fcdn.dmart.in%2Fimages%2Frwd%2Fbanners%2Fhmpg%2F1aug24-crsl-womenscorner1.jpg&w=1920&q=75",
    },
    {
      id: "5",
      link: "https://www.dmart.in/_next/image?url=https%3A%2F%2Fcdn.dmart.in%2Fimages%2Frwd%2Fbanners%2Fhmpg%2F28jan25-crsl-nc-newarrivals.jpg&w=1920&q=75",
    },
  ];

  return (
    <Swiper
    modules={[ Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      autoplay={{ delay: 2000, disableOnInteraction: false }} 
    >
      {images.map((image) => {
        return (
          <SwiperSlide key={image.id}>
            <img src={image.link} alt="img" className="w-full h-full object-cover" />
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
};

export default ImageCarousal;
