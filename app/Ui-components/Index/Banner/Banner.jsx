import bannerImg from "@/public/images/pro1.png";
import Image from "next/image";

export default function Banner() {
  return (
    <div className="px-[8%] lg:px-[12%]  py-5">
      <div className="banner h-auto lg:h-[300px] relative rounded-2xl ">
        <div className="h-full w-full flex">
          <Image
            src={bannerImg}
            alt="Banner"
            className="banner-img2 rounded h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
