"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import products from "@/app/JsonData/ShortProducts.json";
import "swiper/css";
import Link from "next/link";

export default function ProductsSlide() {
  return (
    <div className="px-[8%] lg:px-[12%] py-10">
      <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-3">
        <div className="flex flex-col rounded-2xl p-3 gap-2 border border-t-gray-300 hover:border-[var(--prim-color)] transition-all duration-300 cursor-pointer  ">
          <div className="short-product-title  bg-[var(--light-color)] py-2 px-4 rounded-md">
            <h2 className="Unbounded text-xl inline-block pb-2 ">
              Featured Products
            </h2>
          </div>
          <div className="w-full pt-5">
            <Swiper
              spaceBetween={0}
              slidesPerView={1}
              loop={true}
              speed={1200}
              autoplay={{
                delay: 1500,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }}
              modules={[Autoplay]}>
              <SwiperSlide>
                {products.Featured.map((product) => (
                  <Link
                    href={{
                      pathname: "/Ui-components/Shop",
                      query: { id: product.id },
                    }}
                    key={product.Id}>
                    <div className=" short-ptoduct w-full flex items-center justify-center gap-4 mb-3 ">
                      <div className="w-1/3 ">
                        <Image
                          src={product.image}
                          alt={product.title}
                          width={80}
                          height={80}
                          className="object-contain hover:border-[var(--prim-color)] border border-gray-300 transition-all duration-300 rounded-2xl"
                        />
                      </div>
                      <div className=" short-product-info flex flex-col w-full  ">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500 text-sm ">
                            {product.rate}
                            <i className="bi bi-star-fill text-yellow-400 ml-1"></i>
                          </span>
                          <span className="text-gray-500 text-sm  ">
                            {product.review}
                          </span>
                        </div>
                        <h2 className="Unbounded font-semibold ">
                          {product.title}
                        </h2>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{product.price}</span>
                          <span className="text-gray-500  ">
                            {product.lessprice}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </SwiperSlide>
              <SwiperSlide>
                {products.Featured.map((product) => (
                  <Link
                    href={{
                      pathname: "/Ui-components/Shop",
                      query: { id: product.id },
                    }}
                    key={product.Id}>
                    <div className=" short-ptoduct w-full flex items-center justify-center gap-4 mb-3 ">
                      <div className="w-1/3 ">
                        <Image
                          src={product.image}
                          alt={product.title}
                          width={80}
                          height={80}
                          className="object-contain hover:border-[var(--prim-color)] border border-gray-300 transition-all duration-300 rounded-2xl"
                        />
                      </div>
                      <div className=" short-product-info flex flex-col w-full  ">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500 text-sm ">
                            {product.rate}
                            <i className="bi bi-star-fill text-yellow-400 ml-1"></i>
                          </span>
                          <span className="text-gray-500 text-sm  ">
                            {product.review}
                          </span>
                        </div>
                        <h2 className="Unbounded font-semibold ">
                          {product.title}
                        </h2>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{product.price}</span>
                          <span className="text-gray-500  ">
                            {product.lessprice}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </SwiperSlide>
            </Swiper>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl p-3 gap-2 border border-t-gray-300 hover:border-[var(--prim-color)] transition-all duration-300 cursor-pointer  ">
          <div className="short-product-title  bg-[var(--light-color)] py-2 px-4 rounded-md">
            <h2 className="Unbounded text-xl inline-block pb-2 ">
              Top Selling Products
            </h2>
          </div>
          <div className="w-full pt-5">
            <Swiper
              spaceBetween={0}
              slidesPerView={1}
              loop={true}
              speed={1200}
              autoplay={{
                delay: 1500,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }}
              modules={[Autoplay]}>
              <SwiperSlide>
                {products.TopSelling.map((product) => (
                  <Link
                    href={{
                      pathname: "/Ui-components/Shop",
                      query: { id: product.id },
                    }}
                    key={product.Id}>
                    <div className=" short-ptoduct w-full flex items-center justify-center gap-4 mb-3 ">
                      <div className="w-1/3 ">
                        <Image
                          src={product.image}
                          alt={product.title}
                          width={80}
                          height={80}
                          className="object-contain hover:border-[var(--prim-color)] border border-gray-300 transition-all duration-300 rounded-2xl"
                        />
                      </div>
                      <div className=" short-product-info flex flex-col w-full  ">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500 text-sm ">
                            {product.rate}
                            <i className="bi bi-star-fill text-yellow-400 ml-1"></i>
                          </span>
                          <span className="text-gray-500 text-sm  ">
                            {product.review}
                          </span>
                        </div>
                        <h2 className="Unbounded font-semibold ">
                          {product.title}
                        </h2>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{product.price}</span>
                          <span className="text-gray-500  ">
                            {product.lessprice}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </SwiperSlide>
              <SwiperSlide>
                {products.TopSelling.map((product) => (
                  <Link
                    href={{
                      pathname: "/Ui-components/Shop",
                      query: { id: product.id },
                    }}
                    key={product.Id}>
                    <div className=" short-ptoduct w-full flex items-center justify-center gap-4 mb-3 ">
                      <div className="w-1/3 ">
                        <Image
                          src={product.image}
                          alt={product.title}
                          width={80}
                          height={80}
                          className="object-contain hover:border-[var(--prim-color)] border border-gray-300 transition-all duration-300 rounded-2xl"
                        />
                      </div>
                      <div className=" short-product-info flex flex-col w-full  ">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500 text-sm ">
                            {product.rate}
                            <i className="bi bi-star-fill text-yellow-400 ml-1"></i>
                          </span>
                          <span className="text-gray-500 text-sm  ">
                            {product.review}
                          </span>
                        </div>
                        <h2 className="Unbounded font-semibold ">
                          {product.title}
                        </h2>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{product.price}</span>
                          <span className="text-gray-500  ">
                            {product.lessprice}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </SwiperSlide>
            </Swiper>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl p-3 gap-2 border border-t-gray-300 hover:border-[var(--prim-color)] transition-all duration-300 cursor-pointer  ">
          <div className="short-product-title  bg-[var(--light-color)] py-2 px-4 rounded-md">
            <h2 className="Unbounded text-xl inline-block pb-2 ">
              on-Sale Products
            </h2>
          </div>
          <div className="w-full pt-5">
            <Swiper
              spaceBetween={0}
              slidesPerView={1}
              loop={true}
              speed={1200}
              autoplay={{
                delay: 1500,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }}
              modules={[Autoplay]}>
              <SwiperSlide>
                {products.onSale.map((product) => (
                  <Link
                    href={{
                      pathname: "/Ui-components/Shop",
                      query: { id: product.id },
                    }}
                    key={product.Id}>
                    <div className=" short-ptoduct w-full flex items-center justify-center gap-4 mb-3 ">
                      <div className="w-1/3 ">
                        <Image
                          src={product.image}
                          alt={product.title}
                          width={80}
                          height={80}
                          className="object-contain hover:border-[var(--prim-color)] border border-gray-300 transition-all duration-300 rounded-2xl"
                        />
                      </div>
                      <div className=" short-product-info flex flex-col w-full  ">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500 text-sm ">
                            {product.rate}
                            <i className="bi bi-star-fill text-yellow-400 ml-1"></i>
                          </span>
                          <span className="text-gray-500 text-sm  ">
                            {product.review}
                          </span>
                        </div>
                        <h2 className="Unbounded font-semibold ">
                          {product.title}
                        </h2>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{product.price}</span>
                          <span className="text-gray-500  ">
                            {product.lessprice}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </SwiperSlide>
              <SwiperSlide>
                {products.onSale.map((product) => (
                  <Link
                    href={{
                      pathname: "/Ui-components/Shop",
                      query: { id: product.id },
                    }}
                    key={product.Id}>
                    <div className=" short-ptoduct w-full flex items-center justify-center gap-4 mb-3 ">
                      <div className="w-1/3 ">
                        <Image
                          src={product.image}
                          alt={product.title}
                          width={80}
                          height={80}
                          className="object-contain hover:border-[var(--prim-color)] border border-gray-300 transition-all duration-300 rounded-2xl"
                        />
                      </div>
                      <div className=" short-product-info flex flex-col w-full  ">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500 text-sm ">
                            {product.rate}
                            <i className="bi bi-star-fill text-yellow-400 ml-1"></i>
                          </span>
                          <span className="text-gray-500 text-sm  ">
                            {product.review}
                          </span>
                        </div>
                        <h2 className="Unbounded font-semibold ">
                          {product.title}
                        </h2>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{product.price}</span>
                          <span className="text-gray-500  ">
                            {product.lessprice}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </SwiperSlide>
            </Swiper>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl p-3 gap-2 border border-t-gray-300 hover:border-[var(--prim-color)] transition-all duration-300 cursor-pointer  ">
          <div className="short-product-title  bg-[var(--light-color)] py-2 px-4 rounded-md">
            <h2 className="Unbounded text-xl inline-block pb-2 ">
              Top Rated Products
            </h2>
          </div>
          <div className="w-full pt-5">
            <Swiper
              spaceBetween={0}
              slidesPerView={1}
              loop={true}
              speed={1200}
              autoplay={{
                delay: 1500,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }}
              modules={[Autoplay]}>
              <SwiperSlide>
                {products.TopRated.map((product) => (
                  <Link
                    href={{
                      pathname: "/Ui-components/Shop",
                      query: { id: product.id },
                    }}
                    key={product.Id}>
                    <div className=" short-ptoduct w-full flex items-center justify-center gap-4 mb-3 ">
                      <div className="w-1/3 ">
                        <Image
                          src={product.image}
                          alt={product.title}
                          width={80}
                          height={80}
                          className="object-contain hover:border-[var(--prim-color)] border border-gray-300 transition-all duration-300 rounded-2xl"
                        />
                      </div>
                      <div className=" short-product-info flex flex-col w-full  ">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500 text-sm ">
                            {product.rate}
                            <i className="bi bi-star-fill text-yellow-400 ml-1"></i>
                          </span>
                          <span className="text-gray-500 text-sm  ">
                            {product.review}
                          </span>
                        </div>
                        <h2 className="Unbounded font-semibold ">
                          {product.title}
                        </h2>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{product.price}</span>
                          <span className="text-gray-500  ">
                            {product.lessprice}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </SwiperSlide>
              <SwiperSlide>
                {products.TopRated.map((product) => (
                  <Link
                    href={`/Ui-components/Shop?id=${product.Id}`}
                    key={product.Id}>
                    <div className=" short-ptoduct w-full flex items-center justify-center gap-4 mb-3 ">
                      <div className="w-1/3 ">
                        <Image
                          src={product.image}
                          alt={product.title}
                          width={80}
                          height={80}
                          className="object-contain hover:border-[var(--prim-color)] border border-gray-300 transition-all duration-300 rounded-2xl"
                        />
                      </div>
                      <div className=" short-product-info flex flex-col w-full  ">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500 text-sm ">
                            {product.rate}
                            <i className="bi bi-star-fill text-yellow-400 ml-1"></i>
                          </span>
                          <span className="text-gray-500 text-sm  ">
                            {product.review}
                          </span>
                        </div>
                        <h2 className="Unbounded font-semibold ">
                          {product.title}
                        </h2>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{product.price}</span>
                          <span className="text-gray-500  ">
                            {product.lessprice}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
}
