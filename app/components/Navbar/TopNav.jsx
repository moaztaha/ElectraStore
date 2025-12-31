import Link from "next/link";
import React from "react";

export default function TopNav() {
  return (
    <div className="w-full bg-[var(--prim-color)]  text-white text-sm">
      <div className="flex items-center justify-between flex-column py-3 px-[8%] md:flex-row lg:px-[12%] ">
        <div className="flex gap-4 flex-wrap">
          <Link
            href="#"
            className="pr-3 border-r-2 border-gray-300 hover:underline transition-all duration-300">
            About Us
          </Link>
          <Link
            href="#"
            className="pr-3 border-r-2 border-gray-300 hover:underline transition duration-300">
            Free Delivery
          </Link>
          <Link
            href="#"
            className=" hover:underline transition duration-300">
            Returns Policy
          </Link>
        </div>
        <div className="flex gap-5 flex-wrap transition duration-300">
          <Link
            href="#"
            className="pr-3 border-r-2 border-gray-300 hover:underline transition duration-300">
            Help Center
          </Link>
          <Link
            href="#"
            className=" hover:underline transition duration-300">
            My Account
          </Link>
        </div>
      </div>
    </div>
  );
}
