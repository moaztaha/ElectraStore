import { UserButton } from "@clerk/nextjs";
import Banner from "./Banner/Banner";
import Banners from "./Banners/Banners";
import Benefits from "./Benefits/Benefits";
import BestSales from "./BestSales/BestSales";
import Brands from "./Brands/Brands";
import Category from "./Categoris/Category";
import Deals from "./Deals/Deals";
import Hero from "./Hero/Hero";
import HotDeals from "./Hot-Deals/HotDeals";
import Arrivals from "./New-Arrivals/Arrivals";
import OfferBanner from "./offer-Banner/OfferBanner";
import ProductsSlide from "./Short-Products/ProductsSlide";
import TopSelling from "./Top-Selling/TopSelling";

export default function Index() {
  return (
    <>
      <Hero />
      <Category />
      <Banners />
      <Deals />
      <OfferBanner />
      <TopSelling />
      <HotDeals />
      <BestSales />
      <Banner />
      <ProductsSlide />
      <Brands />
      <Arrivals />
      <Benefits />
    </>
  );
}
