"use client";

import Image from "next/image";
import promoBanner1 from "@/public/images/promobanner1.webp";
import promoBanner2 from "@/public/images/promobanner2.webp";
import promoBanner3 from "@/public/images/promobanner3.webp";
import Link from "next/link";

const banners = [
  { image: promoBanner3, heading: "Bluetooth Speaker" },
  { image: promoBanner1, heading: "Beat Pro X3" },
  { image: promoBanner2, heading: "Season For Mobiles" },
];
export default function Banners() {
  return (
    <div className="px-[8%] lg:px-[12%] w-full ">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {banners.map((banner, index) => (
          <div
            key={index}
            className="   relative h-[280px] rounded-lg overflow-hidden">
            <Image src={banner.image} alt="" className="h-full w-full" />
            <div className="absolute top-0 left-0 h-full w-full bg-black opacity-3"></div>
            <div className="banner-content absolute bottom-[8%] left-[5%]   ">
              <h2 className="bg-[var(--prim-color)] Merienda font-bold text-4xl px-2 py-1 text-white mb-5 rounded-2xl ">
                {banner.heading}
              </h2>
              <Link href="/Ui-components/Shop">
                <button className="bg-[var(--prim-color)]  text-white font-bold px-5 py-3 rounded-full hover:bg-white hover:text-[var(--prim-color)] transition duration-300 cursor-pointer">
                  Shop Now <i className="bi bi-arrow-right ps-2"></i>
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
