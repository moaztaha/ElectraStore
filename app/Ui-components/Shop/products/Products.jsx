"use client";
import { useContextComponent } from "@/app/Context/ContextComponent";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useMemo } from "react";
import Arrivals from "@/app/JsonData/Arrivals.json";
import BestDeals from "@/app/JsonData/BestDeals.json";
import BestSales from "@/app/JsonData/BestSales.json";
import HotDeals from "@/app/JsonData/HotDeals.json";
import ShortProducts from "@/app/JsonData/ShortProducts.json";
import TopSelling from "@/app/JsonData/TopSelling.json";

export default function Products() {
  const AllProducts = useMemo(
    () => [
      ...Arrivals,
      ...BestDeals,
      ...BestSales,
      ...HotDeals,
      ...TopSelling,
      ...(ShortProducts?.Featured || []),
      ...(ShortProducts?.TopSelling || []),
      ...(ShortProducts?.onSale || []),
      ...(ShortProducts?.TopRated || []),
    ],
    []
  );

  const [price, setPrice] = useState(1000);
  const [discount50, setDiscount50] = useState(false);
  const [discount30, setDiscount30] = useState(false);
  const [isNew, setIsNew] = useState(false);
  const [filterdProducts, setFilterdProduts] = useState(AllProducts);

  const { handleAddToCart, handleAddToWishlist } = useContextComponent();

  useEffect(() => {
    let result = AllProducts;

    result = result.filter((p) => {
      const productPrice = parseFloat(
        p.price.toString().replace(/[^0-9.]+/g, "")
      );
      return productPrice <= price;
    });

    if (discount50) result = result.filter((p) => p.sale?.includes("50%"));
    if (discount30) result = result.filter((p) => p.sale?.includes("30%"));
    if (isNew) result = result.filter((p) => p.sale === "New");

    setFilterdProduts(result);
  }, [discount50, discount30, isNew, price, AllProducts]);

  const resetFilters = () => {
    setPrice(1000);
    setDiscount50(false);
    setDiscount30(false);
    setIsNew(false);
    setFilterdProduts(AllProducts);
  };

  return (
    <div className="px-[8%] lg:px-[12%] py-10">
      <div className="my-10">
        <div className="flex flex-col lg:flex-row justify-between gap-10">
          <div className="w-full lg:w-1/4">
            <div className="sticky top-28 border border-gray-200 shadow-sm rounded-2xl p-6 bg-white">
              <div className="border-b border-gray-100 pb-4 flex justify-between items-center">
                <h2 className="Unbounded text-lg font-bold">Filters</h2>
                <button
                  onClick={resetFilters}
                  className="text-sm text-red-500 hover:underline cursor-pointer">
                  Reset All
                </button>
              </div>

              <div className="mt-6">
                <h3 className="Unbounded text-sm mb-4 font-semibold">
                  Max Price: ${price}
                </h3>
                <input
                  type="range"
                  value={price}
                  min={0}
                  max={1000}
                  step={10}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[var(--prim-color)]"
                />
              </div>

              <div className="mt-8">
                <h3 className="Unbounded text-sm font-semibold mb-3">Offers</h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={discount50}
                      onChange={(e) => setDiscount50(e.target.checked)}
                      className="w-4 h-4 accent-[var(--prim-color)]"
                    />
                    <span className="text-gray-600 group-hover:text-black transition-colors">
                      50% Discount
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={discount30}
                      onChange={(e) => setDiscount30(e.target.checked)}
                      className="w-4 h-4 accent-[var(--prim-color)]"
                    />
                    <span className="text-gray-600 group-hover:text-black transition-colors">
                      30% Discount
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={isNew}
                      onChange={(e) => setIsNew(e.target.checked)}
                      className="w-4 h-4 accent-[var(--prim-color)]"
                    />
                    <span className="text-gray-600 group-hover:text-black transition-colors">
                      New Arrivals
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="w-full lg:w-3/4">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
              {filterdProducts.length > 0 ? (
                filterdProducts.map((product, index) => (
                  <div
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
                      className="w-full mt-5 py-3 rounded-xl bg-[var(--light-color)] text-[var(--prim-color)] font-bold hover:bg-[var(--prim-color)] hover:text-white transition-all duration-300 flex items-center justify-center gap-2">
                      Add To Cart <i className="bi bi-cart3"></i>
                    </button>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <i className="bi bi-search text-5xl text-gray-200 mb-4 block"></i>
                  <p className="text-gray-500 Unbounded">
                    No products match your filters.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
