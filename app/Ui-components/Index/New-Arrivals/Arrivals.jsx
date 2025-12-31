"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import products from "@/app/JsonData/Arrivals.json";
import "swiper/css";
import Link from "next/link";
import { useContextComponent } from "@/app/Context/ContextComponent";
import { motion } from "framer-motion";
import { cardFadeUp } from "@/app/lib/motion";
export default function Arrivals() {
  const { handleAddToCart, handleAddToWishlist } = useContextComponent();
  return (
    <div className="px-[8%] lg:px-[12%] py-10">
      <div className="title my-10 flex flex-col  lg:flex-row justify-between items-start gap-5">
        <h1 className="text-5xl Unbounded ">New Arrivals.</h1>
      </div>
      <div className="flex flex-col lg:flex-row items-center gap-5">
        <div className="w-full">
          <Swiper
            slidesPerView={4}
            spaceBetween={20}
            loop={true}
            autoplay={{
              delay: 2500,
            }}
            speed={1500}
            modules={[Autoplay]}
            breakpoints={{
              1200: { slidesPerView: 4 },
              901: { slidesPerView: 3 },
              768: { slidesPerView: 2 },
              575: { slidesPerView: 1 },
              0: { slidesPerView: 1 },
            }}
            className="arrivals-swiper">
            {products.map((product, index) => (
              <SwiperSlide>
                <motion.div
                  variants={cardFadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={index}
                  whileHover={{ y: -8 }}
                  key={index}
                  className="group relative border border-gray-200 rounded-2xl p-5 hover:border-[var(--prim-color)] hover:shadow-xl transition-all duration-300 bg-white">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleAddToWishlist(product);
                    }}
                    className="absolute top-4 left-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-[var(--light-color)] text-[var(--prim-color)] hover:bg-[var(--prim-color)] hover:text-white transition-all duration-300   shadow-sm cursor-pointer">
                    <i className="bi bi-heart-fill"></i>
                  </button>

                  {product.sale && (
                    <span
                      className={`absolute top-0 right-0 text-white text-xs font-bold px-4 py-1.5 rounded-tr-2xl rounded-bl-2xl z-10 ${
                        product.sale.includes("%")
                          ? "bg-red-600"
                          : "bg-yellow-400"
                      }`}>
                      {product.sale}
                    </span>
                  )}

                  <Link
                    href={`/Ui-components/Shop?id=${product.Id}`}
                    className="block">
                    <div className="flex justify-center mb-6 h-48 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.title}
                        width={180}
                        height={180}
                        className="object-contain group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-400 line-through">
                          {product.lessprice}
                        </span>
                        <span className="text-xl font-bold text-[var(--prim-color)]">
                          {product.price}
                        </span>
                      </div>
                      <h2 className="text-lg font-bold Unbounded line-clamp-1 group-hover:text-[var(--prim-color)] transition-colors">
                        {product.title}
                      </h2>
                      <div className="flex justify-between items-center text-sm text-gray-500 font-medium">
                        <span>
                          <i className="bi bi-star-fill text-yellow-400 mr-1"></i>
                          {product.review}
                        </span>
                        <span className="bg-gray-100 px-2 py-0.5 rounded text-[10px] uppercase">
                          Sold: {product.sold}
                        </span>
                      </div>
                    </div>
                  </Link>

                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full mt-5 py-3 rounded-xl bg-[var(--light-color)] text-[var(--prim-color)] font-bold hover:bg-[var(--prim-color)] hover:text-white transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer">
                    Add To Cart <i className="bi bi-cart3"></i>
                  </button>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
