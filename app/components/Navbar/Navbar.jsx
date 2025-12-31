// import cat1 from "@/public/images/category1.webp";
// import cat2 from "@/public/images/category2.webp";
// import cat3 from "@/public/images/category3.webp";
// import cat4 from "@/public/images/category4.webp";
// import cat5 from "@/public/images/category5.webp";
// import cat6 from "@/public/images/category6.webp";
// import cat7 from "@/public/images/category7.webp";
// import cat8 from "@/public/images/category8.webp";
import TopNav from "./TopNav";
import MiddleNav from "./MiddleNav";
import BottomNav from "./BottomNav"

export default function Navbar() {
  return (
    <>
      <div className="w-full">
        <TopNav />
        <MiddleNav />
        <BottomNav />
      </div>
    </>
  );
}
