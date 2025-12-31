"use client";
import Image from "next/image";
import { StaticImageData } from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import category1 from "@/public/images/category1.webp";
import category2 from "@/public/images/category2.webp";
import category3 from "@/public/images/category3.webp";
import category4 from "@/public/images/category4.webp";
import category5 from "@/public/images/category5.webp";
import category6 from "@/public/images/category6.webp";
import category7 from "@/public/images/category7.webp";
import category8 from "@/public/images/category8.webp";

const categories = [
  { image: category1, title: "Mobile", products: "125+ products" },
  { image: category2, title: "Tablets", products: "90+ products" },
  { image: category3, title: "Laptops", products: "80+ products" },
  { image: category4, title: "Television", products: "60+ products" },
  { image: category5, title: "Computer & Gaming", products: "100+ products" },
  { image: category6, title: "Washing Machine", products: "75+ products" },
  { image: category7, title: "Air Conditioner", products: "50+ products" },
  { image: category8, title: "Accessiories", products: "35+ products" },
];

export default function Category() {
  return (
    <div className="px-[8%] lg:px-[12%] py-10 ">
      <Swiper
        slidesPerView={5}
        spaceBetween={20}
        loop={true}
        autoplay={{
          delay: 1500,
        }}
        speed={1500}
        modules={[Autoplay]}
        breakpoints={{
          1400: { slidesPerView: 5 },
          1200: { slidesPerView: 4.5 },
          900: { slidesPerView: 4 },
          768: { slidesPerView: 3 },
          575: { slidesPerView: 2 },
          0: { slidesPerView: 1 },
        }}
        className="ctg-swiper">
        {categories.map((category, index) => (
          <SwiperSlide key={index}>
            <div className="ctg-wrap flex flex-col  items-center justify-center shadow-lg bg-white rounded-lg p-3 h-[250px]">
              <div className="ctg-image h-[130px]">
                <Image
                  src={category.image}
                  alt={category.title}
                  className="h-full object-contain transition-all duration-300"
                />
              </div>
              <div className="cgt-info my-3 text-center  ">
                <h2 className="text-lg mb-2 Unbounded hover:text-[var(--prim-color)] transition-all duration-200 cursor-pointer">
                  {category.title}
                </h2>
                <p className="text-gray-600">{category.products}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
