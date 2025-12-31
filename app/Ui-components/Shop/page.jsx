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

// --- 1. هذا هو المكون الجديد الذي سنضعه في نفس الملف ---
function MyShopData() {
  const searchParams = useSearchParams();
  const productId = searchParams.get("id");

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
  return (
    <>
      {productId ? (
        <ProductDetails id={productId} products={AllProducts} />
      ) : (
        <Products />
      )}
    </>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center Unbounded font-bold">Loading...</div>}>
      <MyShopData />
    </Suspense>
  );
}