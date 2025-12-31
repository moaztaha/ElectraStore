"use client";
import Arrivals from "@/app/JsonData/Arrivals.json";
import BestDeals from "@/app/JsonData/BestDeals.json";
import BestSales from "@/app/JsonData/BestSales.json";
import HotDeals from "@/app/JsonData/HotDeals.json";
import ShortProducts from "@/app/JsonData/ShortProducts.json";
import TopSelling from "@/app/JsonData/TopSelling.json";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Products from "./products/Products";
import ProductDetails from "./productsDetails/ProductsDetails";

export default function ShopPage() {
  const AllProducts = [
    ...Arrivals,
    ...BestDeals,
    ...BestSales,
    ...HotDeals,
    ...TopSelling,
    ...(ShortProducts?.Featured || []),
    ...(ShortProducts?.TopSelling || []),
    ...(ShortProducts?.onSale || []),
    ...(ShortProducts?.TopRated || []),
  ];

  const searchParams = useSearchParams();
  const productId = searchParams.get("id");

  return (
    <>
      <Suspense fallback={<div>Loading shop...</div>}>
        {productId ? (
          <ProductDetails id={productId} products={AllProducts} />
        ) : (
          <Products />
        )}
      </Suspense>
    </>
  );
}
