"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import DealImg1 from "@/public/images/bestdeals1.png";
import DealImg2 from "@/public/images/bestdeals2.png";
import DealImg3 from "@/public/images/bestdeals3.png";
import products from "@/app/JsonData/BestDeals.json";
import "swiper/css";
import Link from "next/link";
import { motion } from "framer-motion";
import { containerVariants, cardVariants } from "@/app/lib/motion";

import { useContextComponent } from "@/app/Context/ContextComponent";

const dealsBanner = [
  {
    image: DealImg1,
    title: "Get 5% Cashback  Up To $150",
    products: "Starting at $90",
  },
  {
    image: DealImg2,
    title: "The New 360 Cameras",
    products: "Starting at $99",
  },
  { image: DealImg3, title: "Kitchen Appliances", products: "Starting at $80" },
];

export default function Deals() {
  const { handleAddToCart } = useContextComponent();
  return (
    <div className="px-[8%] lg:px-[12%] py-10">
      <div className="title my-10 flex flex-col  lg:flex-row justify-between items-start gap-5">
        <h1 className="text-5xl Unbounded ">Todays Best Deals.</h1>
      </div>
      <Swiper
        slidesPerView={2}
        spaceBetween={20}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        speed={1000}
        modules={[Autoplay]}
        breakpoints={{
          1024: { slidesPerView: 2 },
          768: { slidesPerView: 2 },
          0: { slidesPerView: 1 },
        }}
        className="deals-swiper py-5">
        {dealsBanner.map((deal, index) => (
          <SwiperSlide key={index}>
            <div className="deals-wrap relative w-full h-[250px] lg:h-[280px] rounded-[2rem] overflow-hidden group shadow-lg">
              <Image
                src={deal.image}
                alt="Deal Banner"
                fill
                className="object-cover object-center transition-transform duration-700 "
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

              <div className="absolute bottom-6 left-6 z-20">
                <Link href="/Ui-components/Shop">
                  <button className="bg-white text-black font-bold px-6 py-3 rounded-xl hover:bg-[var(--prim-color)] hover:text-white transition-all duration-300 cursor-pointer shadow-xl flex items-center gap-2 transform group-hover:translate-y-[-5px]">
                    Shop Now
                    <i className="bi bi-arrow-right"></i>
                  </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="my-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="  grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {products.map((product, index) => (
            <motion.div
              variants={cardVariants}
              key={index}
              className="product-wrap border border-gray-300 shadow-sm rounded-lg p-4 bg-white hover:shadow-md hover:border-[var(--prim-color)] transition-all duration-300">
              <div className="relative flex items-center justify-center w-full h-50">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={180}
                  height={180}
                  className="object-contain mt-10"
                />
                <div
                  onClick={() => handleAddToCart(product)}
                  className="absolute top-0 right-0 flex items-center mt-1">
                  <button className="bg-[var(--light-color)] text-[var(--prim-color)] font-semibold px-3 py-2 rounded-full hover:bg-[var(--prim-color)] hover:text-white transition-all duration-300 cursor-pointer">
                    Add <i className="bi bi-cart"></i>
                  </button>
                </div>
              </div>
              <Link href={`/Ui-components/Shop?id=${product.Id}`}>
                <div className="product-info space-y-1 mt-5">
                  <h2 className="text-xl font-normal Unbounded my-2 hover:text-[var(--prim-color)] line-clamp-2 transition-all duration-300">
                    {product.title}
                  </h2>
                  <span className="text-yellow-500">
                    <i className="bi bi-star-fill"></i> {product.review}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400 text-sm line-through my-2  ">
                      {product.lessprice}
                    </span>
                    <span className=" text-xl font-bold ">{product.price}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
