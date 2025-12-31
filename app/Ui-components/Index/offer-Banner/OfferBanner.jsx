"use client";

import Image from "next/image";
import Link from "next/link";
import off1 from "@/public/images/off1.png";
import off2 from "@/public/images/off2.png";

const banners = [
  {
    image: off1,
    heading: "Best Offer",
    title: "up to 30% off on headphone",
  },
  {
    image: off2,
    heading: "Game Zone",
    title: "dualsense wireless controller ",
  },
];

export default function OfferBanner() {
  return (
    <div className="px-[8%] lg:px-[12%] w-full py-5">
      <div className="flex flex-col lg:flex-row gap-5">
        {banners.map((banner, index) => (
          <div
            key={index}
            className="group w-full relative h-[300px] rounded-2xl overflow-hidden shadow-sm">
            <Image
              src={banner.image}
              alt={banner.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-100"
            />

  
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

 
            <div className="absolute inset-0 p-8 flex flex-col justify-end items-start">


              <Link href="/Ui-components/Shop">
                <button className="bg-white text-black font-bold px-6 py-3 rounded-xl hover:bg-[var(--prim-color)] hover:text-white transition-all duration-300 cursor-pointer shadow-lg flex items-center gap-2 transform group-hover:translate-y-[-5px]">
                  Shop Now
                  <i className="bi bi-arrow-right"></i>
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
