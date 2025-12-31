"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, EffectFade } from "swiper/modules";

import "swiper/css";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="px-[8%] lg:px-[12%] py-5 ">
      <div className="relative hero flex items-center gap-5">
        <Swiper
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          speed={1200}
          fadeEffect={{ crossFade: true }}
          modules={[Navigation, EffectFade, Autoplay]}
          effect="fade"
          className="w-full hero-swiper ">
          {/* Slide 1 */}
          <SwiperSlide>
            <div
              className="hero-wrap relative w-full h-[550px] overflow-hidden border border-gray-200 flex flex-column lg:flex-row items-center justify-between  bg-cover bg-center rounded-lg "
              style={{
                backgroundImage: "url('/images/banner3.png')",
              }}>
              <div className="w-full p-5 z-3 h-full flex items-start justify-center flex-col    ">
                <h1 className="Merienda  text-4xl lg:text-6xl md:5xl font-bold text-black leading-tight">
                  Xbox One Pro
                  <br />
                  <span className="inline-flex items-center gap-3 mt-3">
                    <span className="bg-[var(--prim-color)] text-white px-2 py-2 rounded-2xl">
                      Wireless
                    </span>
                    Controller
                  </span>
                </h1>

                <p className="w-[80%] my-3">Revolution Pro Controller</p>
                <Link href="/Ui-components/Shop">
                  <button className=" z-10 px-5 py-3 rounded-full text-white font-bold mt-5 bg-[var(--prim-color)] hover:bg-white hover:text-[var(--prim-color)] transition-all cursor-pointer  ">
                    Shop Now <i className="bi bi-cart ml-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>
          {/* Slide 2 */}
          <SwiperSlide>
            <div
              className="hero-wrap relative w-full h-[550px] overflow-hidden border border-gray-200 flex flex-column lg:flex-row items-center justify-between  bg-cover bg-center rounded-lg "
              style={{
                backgroundImage: "url('/images/banner1.png')",
              }}>
              <div className="w-full p-5 z-3 h-full flex items-start justify-center flex-col   ">
                <h1 className="Merienda text-4xl lg:text-6xl md:5xl font-bold text-black leading-tight">
                  Bobovr Z4 Virtual
                  <br />
                  <span className="inline-flex items-center gap-3 mt-3">
                    <span className="bg-[var(--prim-color)] text-white px-3 py-2 rounded-2xl">
                      Reality
                    </span>
                    3D Glasses
                  </span>
                </h1>

                <p className="w-[80%] my-3">
                  Virtual reality through a new lens
                </p>
                <Link href="/Ui-components/Shop">
                  <button className=" z-10 px-5 py-3 rounded-full text-white font-bold mt-5 bg-[var(--prim-color)] hover:bg-white hover:text-[var(--prim-color)] transition-all cursor-pointer  ">
                    Shop Now <i className="bi bi-cart ml-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>
          {/* Slide 3 */}
          <SwiperSlide>
            <div
              className="hero-wrap relative w-full h-[550px] overflow-hidden border border-gray-200 flex flex-column lg:flex-row items-center justify-between  bg-cover bg-center rounded-lg "
              style={{
                backgroundImage: "url('/images/banner2.png')",
              }}>
              <div className="w-full p-5 z-3 h-full flex items-start justify-center flex-col   ">
                <h1 className="Merienda  text-4xl lg:text-6xl md:5xl font-bold text-black leading-tight">
                  Creative Halo
                  <br />
                  <span className="inline-flex items-center gap-3 mt-3">
                    <span className="bg-[var(--prim-color)] text-white px-3 py-2 rounded-2xl">
                      Wireless
                    </span>
                    Speaker
                  </span>
                </h1>

                <p className="w-[80%] my-3">Revolution Pro Controller</p>
                <Link href="/Ui-components/Shop">
                  <button className=" z-10 px-5 py-3 rounded-full text-white font-bold mt-5 bg-[var(--prim-color)] hover:bg-white hover:text-[var(--prim-color)] transition-all cursor-pointer  ">
                    Shop Now <i className="bi bi-cart ml-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}
