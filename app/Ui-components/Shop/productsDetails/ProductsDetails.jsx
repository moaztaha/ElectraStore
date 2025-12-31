"use client";
import Image from "next/image";
import { useContextComponent } from "@/app/Context/ContextComponent";
import Link from "next/link";

export default function ProductsDetails({ id, products }) {
  const { handleAddToCart, handleAddToWishlist } = useContextComponent();

  const product = products.find((p) => p.Id.toString() === id?.toString());

  if (!product) {
    return (
      <div className="py-20 text-center Unbounded">The Product Not Found</div>
    );
  }

  return (
    <div className="px-[8%] lg:px-[12%] py-10">
      <div className="flex justify-between xl:flex-row flex-col  gap-5 over">
        <div className="w-full lg:w-1/w xl:sticky flex flex-col lg:flex-row top-[8%] left-0 h-fit justify-start gap-10">
          <div className="border border-gray-300 rounded-2xl p-10 flex items-center justify-center">
            <Image
              src={product.image}
              alt={product.title}
              width={300}
              height={300}
              className="object-cover "
            />
          </div>
          <div className=" w-full lg:w-1/2 flex flex-col gap-4">
            <h2 className="Unbounded text-3xl">{product.title}</h2>
            <span className="flex items-center border-b border-gray-300 text-yellow-500 text-md pb-3 mt-3">
              <i class="bi bi-star-fill text-yellow-400 me-1"></i>
              <i class="bi bi-star-fill text-yellow-400 me-1"></i>
              <i class="bi bi-star-fill text-yellow-400 me-1"></i>
              <i class="bi bi-star-fill text-yellow-400 me-1"></i>
              <i class="bi bi-star-fill text-yellow-400 me-1"></i>
              <span className="text-black font-medium ">
                4.5 star Rating {product.review}
              </span>
            </span>
            <p className=" my-3  ">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Blanditiis fugiat saepe id rerum dignissimos facere veritatis nam
              officia, modi itaque!
            </p>
            <div className="flex items-center gap-3 pb-3 border-b border-gray-300">
              <h3 className="Unbounded text-2xl">{product.price}</h3>
              <del className="Unbounded text-gray-400">{product.lessprice}</del>
            </div>
            <p className="py-2 px-2 bg-green-200 rounded ">
              Special Offer: <span className="font-bold">5days</span> Remains
              untill the end of the offer
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleAddToCart(product)}
                className=" px-5 py-3  bg-[var(--prim-color)] text-white hover:bg-white border border-gray-300 hover:border-[var(--prim-color)] rounded-lg hover:text-[var(--prim-color)] transition-all duration-300 cursor-pointer">
                Add To Cart <i className="bi bi-cart me-1"></i>
              </button>
              <button
                onClick={() => handleAddToWishlist(product)}
                className=" px-5 py-3  bg-[var(--prim-color)] text-white border border-gray-300 hover:border-[var(--prim-color)]  hover:bg-white rounded-lg hover:text-[var(--prim-color)] transition-all duration-300 cursor-pointer">
                Add To Wishlist <i className="bi bi-heart me-1"></i>
              </button>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-1/2">
          <div className="border border-gray-300 rounded-md">
            <div className="p-3">
              <div className="flex items-center justify-between gap-3 p-3 bg-[var(--prim-color)] text-white rounded-full  ">
                <p>
                  <i className="bi bi-shop bg-white rounded-full mr-2 px-3 py-2  text-black"></i>
                  By :ElectraStore
                </p>
                <Link href="/Ui-components/Shop">
                  <button className="px-3 py-2 bg-white text-[var(--prim-color)] rounded-full  font-semibold hover:text-white hover:bg-black transition-all duration-300 cursor-pointer">
                    View More
                  </button>
                </Link>
              </div>
            </div>
            <div className=" border-b border-gray-300">
              <div className="flex items-center gap-3 p-4 bg-[var(--prim-color)] text-white  ">
                <i className="bi bi-truck bg-white rounded-full mr-2 px-3 py-2  text-[var(--prim-color)] text-2xl"></i>
                <div>
                  <h3 className="Unbounded text-lg">Fast Delivery</h3>
                  <p>Lightning-fast shipping, guaranteed.</p>
                </div>
              </div>
            </div>
            <div className=" border-b border-gray-300">
              <div className="flex items-center gap-3 p-4 bg-[var(--prim-color)] text-white  ">
                <i className="bi bi-arrow-return-left bg-white rounded-full mr-2 px-3 py-2  text-[var(--prim-color)] text-2xl"></i>
                <div>
                  <h3 className="Unbounded text-lg">Free 30-day returns</h3>
                  <p>Shop risk-free with easy returns.</p>
                </div>
              </div>
            </div>
            <div className=" border-b border-gray-300">
              <div className="flex items-center gap-3 p-4 bg-[var(--prim-color)] text-white  ">
                <i className="bi bi-bag-check bg-white rounded-full mr-2 px-3 py-2  text-[var(--prim-color)] text-2xl"></i>
                <div>
                  <h3 className="Unbounded text-lg">
                    Pickup available at Shop location
                  </h3>
                  <p>Usually ready in 24 hours.</p>
                </div>
              </div>
            </div>
            <div className=" border-b border-gray-300">
              <div className="flex items-center gap-3 p-4 bg-[var(--prim-color)] text-white  ">
                <i className="bi bi-bag-check bg-white rounded-full mr-2 px-3 py-2  text-[var(--prim-color)] text-2xl"></i>
                <div>
                  <h3 className="Unbounded text-lg">Payment</h3>
                  <p>
                    Payment upon receipt of goods, Payment by card in the
                    department, Google Pay, Online card.
                  </p>
                </div>
              </div>
            </div>
            <div className=" border-b border-gray-300">
              <div className="flex items-center gap-3 p-4 bg-[var(--prim-color)] text-white  ">
                <i className="bi bi-clipboard-heart bg-white rounded-full mr-2 px-3 py-2  text-[var(--prim-color)] text-2xl"></i>
                <div>
                  <h3 className="Unbounded text-lg">Warranty</h3>
                  <p>
                    The Consumer Protection Act does not provide for the return
                    of this product of proper quality.
                  </p>
                </div>
              </div>
            </div>
            <div className=" ">
              <div className="flex items-center gap-3 p-4 bg-[var(--prim-color)] text-white  ">
                <i className="bi bi-box2-heart bg-white rounded-full mr-2 px-3 py-2  text-[var(--prim-color)] text-2xl"></i>
                <div>
                  <h3 className="Unbounded text-lg">Packaging</h3>
                  <p>
                    Research & development value proposition graphical user
                    interface investor.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
