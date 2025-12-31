"use client";

import brandImg1 from "@/public/images/brand-img2.webp";
import brandImg2 from "@/public/images/brand-img3.webp";
import brandImg3 from "@/public/images/brand-img4.webp";
import brandImg4 from "@/public/images/brand-img5.webp";
import brandImg5 from "@/public/images/brand-img2.webp";
import brandImg6 from "@/public/images/brand-img3.webp";
import brandImg7 from "@/public/images/brand-img4.webp";

const brands = [
  brandImg1,
  brandImg2,
  brandImg3,
  brandImg4,
  brandImg5,
  brandImg6,
  brandImg7,
];
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
export default function Brands() {
  return (
    <div className="px-[8%] lg:px-[12%] gap-10 ">
      <div className="bg-[var(--light-color)] h-[180px] rounded-xl p-4">
        <div className="brand-title w-full mt-10 flex items-center justify-center gap-5">
          <h1 className="Unbounded text-4xl mb-8">Shop by Brands</h1>
        </div>
        <div className="w-full  ">
          <Swiper
            slidesPerView={5}
            spaceBetween={10}
            loop={true}
            autoplay={{
              delay: 0,
            }}
            speed={4000}
            modules={[Autoplay]}
            breakpoints={{
              1400: { slidesPerView: 5 },
              1000: { slidesPerView: 4 },
              768: { slidesPerView: 3 },
              500: { slidesPerView: 2 },
              0: { slidesPerView: 1 },
            }}
            className=" w-full">
            {brands.map((brand, index) => (
              <SwiperSlide
                key={index}
                className="flex items-center justify-center">
                <Image
                  src={brand}
                  alt=""
                  width={160}
                  height={160}
                  className="object-contain cursor-pointer hover:scale-95 transition-all duration-300 bg-white p-2 rounded-lg "
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
