"use client";

import { useContextComponent } from "@/app/Context/ContextComponent";
import Link from "next/link";
import Image from "next/image";

export default function CartPage() {
  const { cartItems, handleQtyChange, handleRemoveCart } =
    useContextComponent();

  const parsePrice = (price) => {
    if (typeof price === "number") return price;
    return parseFloat(price?.toString().replace(/[$,]/g, "")) || 0;
  };

  const subtotal = cartItems.reduce((acc, item) => {
    const price = parsePrice(item.price);
    const quantity = Number(item.quantity) || 1;
    return acc + price * quantity;
  }, 0);

  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <>
      {/* Header - نفس ستايل الويشليست */}
      <div className="px-[8%] lg:px Cust-[12%] bg-[var(--prim-color)] text-white py-8">
        <h2 className="Unbounded text-3xl font-bold">Shopping Cart</h2>
        <p className="text-sm opacity-80 mt-1">
          {cartItems.length} items in your cart
        </p>
      </div>

      <div className="px-[8%] lg:px-[12%] py-10">
        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <i className="bi bi-cart-x text-6xl text-gray-300 mb-4 block"></i>
            <h3 className="Unbounded text-xl text-gray-600 mb-4">
              Your Cart Is Empty
            </h3>
            <Link
              href="/Ui-components/Shop"
              className="inline-block bg-[var(--prim-color)] text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all">
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-10 items-start">
            {/* Cart Items List */}
            <div className="flex-1 w-full">
              {/* Desktop Table View */}
              <div className="hidden md:block overflow-hidden rounded-2xl border border-gray-200 shadow-sm bg-white">
                <table className="min-w-full">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="px-6 py-4 Unbounded text-xs font-bold text-gray-500 uppercase text-left">
                        Product
                      </th>
                      <th className="px-6 py-4 Unbounded text-xs font-bold text-gray-500 uppercase text-left">
                        Price
                      </th>
                      <th className="px-6 py-4 Unbounded text-xs font-bold text-gray-500 uppercase text-left">
                        Quantity
                      </th>
                      <th className="px-6 py-4 Unbounded text-xs font-bold text-gray-500 uppercase text-left">
                        Subtotal
                      </th>
                      <th className="px-6 py-4 Unbounded text-xs font-bold text-gray-500 uppercase text-center">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {cartItems.map((item) => {
                      const price = parsePrice(item.price);
                      const quantity = Number(item.quantity) || 1;
                      return (
                        <tr
                          key={item.Id}
                          className="hover:bg-gray-50/50 transition-colors group">
                          <td className="py-5 px-6 flex items-center gap-4">
                            <div className="w-20 h-20 relative bg-gray-100 rounded-xl p-2 shrink-0">
                              <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-contain"
                              />
                            </div>
                            <p className="font-bold text-gray-800 line-clamp-1 max-w-[200px]">
                              {item.title}
                            </p>
                          </td>
                          <td className="px-6 font-medium text-gray-600">
                            ${price.toFixed(2)}
                          </td>
                          <td className="px-6">
                            <div className="flex items-center bg-gray-100 rounded-xl w-fit overflow-hidden border border-gray-200">
                              <button
                                onClick={() =>
                                  handleQtyChange(
                                    item.Id,
                                    Math.max(1, quantity - 1)
                                  )
                                }
                                className="px-3 py-1 hover:bg-white transition-colors cursor-pointer text-lg font-bold">
                                -
                              </button>
                              <span className="px-4 py-1 bg-white font-bold min-w-[40px] text-center">
                                {quantity}
                              </span>
                              <button
                                onClick={() =>
                                  handleQtyChange(item.Id, quantity + 1)
                                }
                                className="px-3 py-1 hover:bg-white transition-colors cursor-pointer text-lg font-bold">
                                +
                              </button>
                            </div>
                          </td>
                          <td className="px-6 font-bold text-[var(--prim-color)]">
                            ${(price * quantity).toFixed(2)}
                          </td>
                          <td className="px-6 text-center">
                            <button
                              onClick={() => handleRemoveCart(item.Id)}
                              className="w-9 h-9 flex items-center justify-center rounded-full bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all cursor-pointer">
                              <i className="bi bi-trash"></i>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View - نفس ستايل الويشليست */}
              <div className="md:hidden space-y-4">
                {cartItems.map((item) => {
                  const price = parsePrice(item.price);
                  const quantity = Number(item.quantity) || 1;
                  return (
                    <div
                      key={item.Id}
                      className="border border-gray-200 rounded-2xl p-4 bg-white shadow-sm flex flex-col gap-4">
                      <div className="flex gap-4">
                        <div className="w-24 h-24 bg-gray-50 rounded-xl relative shrink-0">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-contain p-2"
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-center">
                          <h3 className="font-bold text-gray-800 line-clamp-2 leading-tight mb-2">
                            {item.title}
                          </h3>
                          <p className="text-[var(--prim-color)] font-bold text-lg">
                            ${price.toFixed(2)}
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <div className="flex items-center bg-white rounded-lg border border-gray-200 overflow-hidden">
                          <button
                            onClick={() =>
                              handleQtyChange(
                                item.Id,
                                Math.max(1, quantity - 1)
                              )
                            }
                            className="px-4 py-1 text-xl font-bold">
                            -
                          </button>
                          <span className="px-4 py-1 font-bold text-gray-700 border-x border-gray-200">
                            {quantity}
                          </span>
                          <button
                            onClick={() =>
                              handleQtyChange(item.Id, quantity + 1)
                            }
                            className="px-4 py-1 text-xl font-bold">
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => handleRemoveCart(item.Id)}
                          className="text-red-500 font-medium flex items-center gap-1">
                          <i className="bi bi-trash"></i> Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sticky Order Summary */}
            <div className="w-full lg:w-[380px] lg:sticky lg:top-24">
              <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xl shadow-gray-100/50 space-y-6">
                <h2 className="Unbounded text-xl font-bold text-gray-800 border-b border-gray-100 pb-4">
                  Order Summary
                </h2>
                <div className="space-y-4">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal</span>
                    <span className="font-bold text-gray-800">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Estimated Tax (10%)</span>
                    <span className="font-bold text-gray-800">
                      ${tax.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-500 bg-green-50 p-2 rounded-lg">
                    <span className="text-green-700">Shipping</span>
                    <span className="text-green-700 font-bold uppercase text-xs">
                      Free
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="Unbounded font-bold text-lg">Total</span>
                  <span className="Unbounded font-black text-2xl text-[var(--prim-color)]">
                    ${total.toFixed(2)}
                  </span>
                </div>

                <Link href="/Ui-components/pages/checkout" className="block">
                  <button className="w-full bg-[var(--prim-color)] text-white py-4 rounded-2xl font-bold Unbounded text-sm hover:bg-black transition-all duration-300 shadow-lg shadow-[var(--prim-color)]/20 cursor-pointer uppercase tracking-wider">
                    Proceed to Checkout
                  </button>
                </Link>

                <p className="text-[10px] text-gray-400 text-center uppercase tracking-widest font-bold">
                  Secure Checkout Guaranteed
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
