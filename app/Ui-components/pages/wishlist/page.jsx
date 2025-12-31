"use client";
import { useContextComponent } from "@/app/Context/ContextComponent";
import Link from "next/link";
import Image from "next/image"; 

export default function Wishlist() {
  const { wishlistItems, handleRemoveWishlist, handleAddToCart } =
    useContextComponent();

  const parsePrice = (price) => {
    if (typeof price === "number") return price;
    return parseFloat(price?.toString().replace(/[$,]/g, "")) || 0;
  };

  return (
    <>
      {/* Header */}
      <div className="px-[8%] lg:px-[12%] bg-[var(--prim-color)] text-white py-8">
        <h2 className="Unbounded text-3xl font-bold">My Wishlist</h2>
        <p className="text-sm opacity-80 mt-1">Manage your favorite products</p>
      </div>

      <div className="px-[8%] lg:px-[12%] py-10">
        {wishlistItems.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <i className="bi bi-heart text-6xl text-gray-300 mb-4 block"></i>
            <h3 className="Unbounded text-xl text-gray-600 mb-4">
              Your Wishlist Is Empty
            </h3>
            <Link
              href="/Ui-components/Shop"
              className="inline-block bg-[var(--prim-color)] text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-10">
            {/* Desktop Table */}
            <div className="hidden md:block overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
              <table className="min-w-full bg-white">
                <thead className="bg-gray-50">
                  <tr className="border-b border-gray-200">
                    <th className="px-6 py-4 Unbounded text-xs font-bold text-gray-500 uppercase text-left">
                      Product
                    </th>
                    <th className="px-6 py-4 Unbounded text-xs font-bold text-gray-500 uppercase text-left">
                      Price
                    </th>
                    <th className="px-6 py-4 Unbounded text-xs font-bold text-gray-500 uppercase text-center">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {wishlistItems.map((item) => {
                    const price = parsePrice(item.price);
                    return (
                      <tr
                        key={item.Id}
                        className="hover:bg-gray-50 transition-colors group">
                        <td className="py-4 px-6 flex items-center gap-6">
                          <div className="w-24 h-24 relative bg-gray-100 rounded-xl p-2 shrink-0">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              className="object-contain"
                            />
                          </div>
                          <div>
                            <p className="font-bold text-gray-800 text-lg line-clamp-1">
                              {item.title}
                            </p>
                            <span className="text-yellow-500 text-sm">
                              <i className="bi bi-star-fill mr-1"></i>
                              {item.review}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6 font-bold text-[var(--prim-color)] text-lg">
                          ${price.toFixed(2)}
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex justify-center gap-3">
                            <button
                              onClick={() => handleAddToCart(item)}
                              title="Add to cart"
                              className="bg-[var(--prim-color)] text-white w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
                              <i className="bi bi-cart-plus"></i>
                            </button>
                            <button
                              onClick={() => handleRemoveWishlist(item.Id)}
                              title="Remove"
                              className="bg-red-50 text-red-500 w-10 h-10 rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition-all cursor-pointer">
                              <i className="bi bi-trash"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
              {wishlistItems.map((item) => {
                const price = parsePrice(item.price);
                return (
                  <div
                    key={item.Id}
                    className="border border-gray-200 rounded-2xl p-4 bg-white shadow-sm flex gap-4">
                    <div className="w-24 h-24 bg-gray-50 rounded-xl relative shrink-0">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="font-bold text-gray-800 line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="text-[var(--prim-color)] font-bold">
                          ${price.toFixed(2)}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAddToCart(item)}
                          className="flex-1 bg-[var(--prim-color)] text-white py-1.5 rounded-lg text-sm font-bold">
                          Add to Cart
                        </button>
                        <button
                          onClick={() => handleRemoveWishlist(item.Id)}
                          className="w-10 bg-red-50 text-red-500 rounded-lg flex items-center justify-center">
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
