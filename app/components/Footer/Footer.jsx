import Image from "next/image";
import Link from "next/link";
import paymentImg from "@/public/images/payment.png";

export default function Footer() {
  return (
    <>
      <div className=" footer px-[8%] lg: px-[12%] py-10">
        <div className="flex flex-col xl:flex-row pb-10">
          <div className="flex flex-col  lg:mb-0 mb-5">
            <Link href="/" className="text-3xl font-bold Merienda ">
              Electra<span className="text-[var(--prim-color)]">Store</span>
            </Link>
            <p className="text-gray-700 my-3">
              We are a team of designers and developers that create high quality
              template
            </p>
            <div className="flex flex-col gap-y-6 mt-3">
              <p className="text-lg ">
                <i className="bi bi-geo-alt-fill text-white bg-[var(--prim-color)]  px-3 py-2 mr-3 rounded-full "></i>
                789 Inner Lane, Biyes park, California
              </p>
              <p className="text-lg ">
                <i className="bi bi-telephone text-white bg-[var(--prim-color)] px-3 py-2 mr-3 rounded-full "></i>
                (+91)123456789
              </p>
              <p className="text-lg ">
                <i className="bi bi-envelope text-white bg-[var(--prim-color)] px-3 py-2 mr-3 rounded-full "></i>
                webexample@gmail.com
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
            <div className="flex flex-col p-0 lg:ps-5">
              <h2 className="Unbounded text-xl mb-3">Information</h2>
              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Delivery
              </Link>

              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                About Us
              </Link>

              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Secure Payment
              </Link>

              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Contact Us
              </Link>

              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Sitemap
              </Link>
              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Stores
              </Link>
            </div>
            <div className="flex flex-col p-0 lg:ps-5">
              <h2 className="Unbounded text-xl mb-3">CUSTOM LINKS</h2>
              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Legal Notice
              </Link>

              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Prices Drop
              </Link>

              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                New Products
              </Link>

              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Best Sales
              </Link>
            </div>
            <div className="flex flex-col p-0 lg:ps-5">
              <h2 className="Unbounded text-xl mb-3">Quick Links</h2>
              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Return Policy
              </Link>

              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Terms Of Use
              </Link>

              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Secure Payment
              </Link>

              <Link
                href="/"
                className="mb-2 text-gray-700 hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Security
              </Link>

              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                About Us
              </Link>
              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Store Pickup
              </Link>
            </div>
            <div className="flex flex-col p-0 lg:ps-5">
              <h2 className="Unbounded text-xl mb-3">Company</h2>
              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)]hover:ps-2 transition-all duration-300 ">
                About Us
              </Link>

              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Careers
              </Link>

              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Affiliates
              </Link>

              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Blog
              </Link>

              <Link
                href="/"
                className="mb-2 text-gray-700  hover:text-[var(--prim-color)] hover:ps-2 transition-all duration-300 ">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="bottom-footer px-[8%] lg:px-[12%] py-5 bg-[var(--light-color)]">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
          <p className="text-lg">
            ©2025. All Rights Reserved By <strong>Moaz</strong>
          </p>
          <Image src={paymentImg} alt="" />
        </div>
      </div>
    </>
  );
}
