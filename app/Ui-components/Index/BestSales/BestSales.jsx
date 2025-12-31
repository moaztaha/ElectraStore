"use client";
import Image from "next/image";
import Link from "next/link";
import Products from "@/app/JsonData/BestSales.json";
import { useContextComponent } from "@/app/Context/ContextComponent";
import BestSalesBanner from "@/public/images/boon.jpg";
export default function BestSales() {
  const { handleAddToCart } = useContextComponent();
  return (
    <div className="px-[8%] lg:px-[12%] py-5">
      <div className="title my-10 flex flex-col lg:flex-row justify-between items-start gap-5">
        <h1 className="text-5xl Unbounded ">Todays Best Sales</h1>
      </div>
      <div className="flex flex-col lg:flex-row items-center gap-5">
        <div className="w-full lg:w-2/3">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {Products.map((product, index) => (
              <div
                key={index}
                className="group relative border border-gray-200 rounded-2xl p-5 hover:border-(--prim-color) hover:shadow-xl transition-all duration-300 bg-white">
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
                        <i className="bi bi-star-fill text-yellow-400 mr-1"></i>{" "}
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
              </div>
            ))}
          </div>
        </div>

        <div className=" best-sell-banner border border-gray-300  w-full lg:w-1/3 p-11 rounded-2xl flex flex-col items-center justify-center text-center">
          <Image
            src={BestSalesBanner}
            alt=""
            className="h-[270px] w-full object-cover"
          />
          <h1 className="Merienda text-2xl font-semibold text-blac my-4 ">
            Numkuda USB 2.0 Gamepad
          </h1>
          <Link href="/Ui-components/Shop">
            <button className="px-6 py-3 text-lg font-semibold mt-4 bg-black text-white rounded-lg hover:text-[var(--prim-color)] hover:bg-white transition-all duration-200 cursor-pointer">
              Shop Now <i className="bi bi-cart"></i>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
