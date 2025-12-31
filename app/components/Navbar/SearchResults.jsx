"use client";

import Arrivals from "@/app/JsonData/Arrivals.json";
import BestDeals from "@/app/JsonData/BestDeals.json";
import BestSales from "@/app/JsonData/BestSales.json";
import HotDeals from "@/app/JsonData/HotDeals.json";
import ShortProducts from "@/app/JsonData/ShortProducts.json";
import TopSelling from "@/app/JsonData/TopSelling.json";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
export default function SearchResults() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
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
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredProducts([]);
      return;
    }
    const result = AllProducts.filter((product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(result.slice(0, 5));
  }, [searchTerm, AllProducts]);

  return (
    <>
      <input
        type="text"
        name="name"
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search for a product or brand"
        className="flex-1 border px-3 py-2 rounded-s-lg border-gray-400 outline-none"
      />
      {filteredProducts.length > 0 && (
        <div className="absolute top-full left-0 w-full bg-white text-[var(--prim-color)] font-semibold border border-[var(--prim-color)] rounded-lg mt-1 shadow-lg z-[100000000]">
          {filteredProducts.map((product) => (
            <Link
              key={product.Id}
              href={`/Ui-components/Shop?id=${product.Id}`}
              onClick={() => setSearchTerm("")}
              className="flex items-center gap-3 p-2 hover:bg-[var(--prim-color)] hover:text-white transition-all duration-300 cursor-pointer">
              <Image
                src={product.image}
                alt={product.title}
                width={40}
                height={40}
                className="object-contain border border-gray-200 rounded"
              />
              <span className="text-sm">{product.title}</span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
