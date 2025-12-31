"use client";

import { useContextComponent } from "@/app/Context/ContextComponent";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Checkout() {
  const { cartItems } = useContextComponent();

  const [deliveryOption, setDeliveryOption] = useState("ship");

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

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    const inputs = document.querySelectorAll(
      "input[required], select[required]"
    );

    let allInputs = true;

    inputs.forEach((input) => {
      if (!input.value.trim()) {
        allInputs = false;
        input.style.border = "1px solid red";
      } else {
        input.style.border = "1px solid #ccc";
      }
    });

    if (!allInputs) {
      toast.error("Please Fill All Required Fields Before Placing Your Order!");
      return;
    }

    localStorage.removeItem("cart");
    toast.success("Order Placed Successfully!");

    setTimeout(() => {
      window.location.href = "/";
    }, 2000);
  };

  return (
    <>
      <div className="px-[8%] lg:px-[12%] bg-[var(--prim-color)] text-white py-5">
        <h2 className="Unbounded text-2xl">Checkout</h2>
      </div>

      <div className="px-[8%] lg:px-[12%] py-10">
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Checkout */}
          <div className="lg:col-span-7">
            <h5 className="mb-2 Unbounded text-2xl">Contact</h5>

            <input
              className="border border-gray-300 w-full p-2 mb-3 rounded"
              placeholder="Email Or Mobile Phone Number"
              required
            />

            <div className="mb-5">
              <input
                type="checkbox"
                id="newsCheck"
                className="me-2 cursor-pointer"
              />
              <label htmlFor="newsCheck">Email me with news and offers</label>
            </div>

            <h5 className="mb-2 Unbounded text-2xl">Delivery</h5>

            <div className="mb-3 flex gap-4">
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  name="deliveryOption"
                  checked={deliveryOption === "ship"}
                  onChange={() => setDeliveryOption("ship")}
                />
                Ship
              </label>

              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  name="deliveryOption"
                  checked={deliveryOption === "pickup"}
                  onChange={() => setDeliveryOption("pickup")}
                />
                pickup in store
              </label>
            </div>

            {deliveryOption === "ship" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <select
                  className="form-select border border-gray-300 rounded p-2 md:col-span-2"
                  required>
                  <option value="">Select Country</option>
                  <option>Vietnam</option>
                  <option>France</option>
                  <option>Germany</option>
                </select>

                <input
                  type="text"
                  className="border border-gray-300 rounded p-2"
                  placeholder="First Name (optional)"
                />

                <input
                  type="text"
                  className="border border-gray-300 rounded p-2"
                  placeholder="Last Name (optional)"
                />
              </div>
            )}
            {deliveryOption === "pickup" && (
              <div className="my-4 p-3 border border rounded bg-red-50 text-red-700">
                <strong>No Stores Available with your item</strong>
                <div>
                  <Link href="#" className="underline">
                    Ship to address
                  </Link>
                  instead
                </div>
              </div>
            )}
            <input
              type="text"
              className="border border-gray-300 rounded w-full p-2 mb-3"
              placeholder="Adress"
            />
            <input
              type="text"
              className="border border-gray-300 rounded w-full p-2 mb-3"
              placeholder="Apartment, suit, ect"
            />
            <div className="grid grid-col-1 md:grid-cols-2 gap-3 mb-3">
              <input
                type="text"
                className="border border-gray-300 rounded w-full p-2"
                placeholder="City"
              />
              <input
                type="text"
                className="border border-gray-300 rounded w-full p-2"
                placeholder="Postal Code"
              />
            </div>
            <div className="">
              <input
                type="checkbox"
                id="nexttime"
                className="me-2 mb-6 cursor-pointer"
              />
              <label htmlFor="nexttime    ">
                Save this information for next time
              </label>
              <h5 className="mb-2 Unbounded text-2xl">Shipping Method</h5>
              <div className=" grid grid-col-1 md:grid-cols-2 gap-3 mb-4 px-2 py-2 rounded bg-[var(--prim-color)] ">
                <div className="md:col-span-2 flex justify-between items-center ">
                  <p className="text-lg font-semibold text-white ">Standard</p>
                  <p className="text-green-500 text-xl ">FREE</p>
                </div>
              </div>

              <h5 className="mb-2 Unbounded text-2xl">Payment</h5>
              <p className="text-gray-500 mb-4">
                All transactions are secure and encrypted.
              </p>
              <div className="border border-gray-300 rounded  ">
                <div className="grid grid-col-1 md:grid-cols-2 gap-3 p-3  rounded ">
                  <input
                    type="text"
                    className="border border-gray-300 rounded w-full p-2  md:col-span-2"
                    placeholder="Card Number"
                  />
                  <input
                    type="text"
                    className="border border-gray-300 rounded w-full p-2 "
                    placeholder="Exprition date (MM / YY)"
                  />
                  <input
                    type="text"
                    className="border border-gray-300 rounded w-full p-2  "
                    placeholder="Security Code"
                  />
                  <input
                    type="text"
                    className="border border-gray-300 rounded w-full p-2  md:col-span-2"
                    placeholder="Name on  Card"
                  />
                </div>
              </div>
              <button
                type="submit"
                onClick={handlePlaceOrder}
                className="w-full mt-3 p-2 text-white bg-[var(--prim-color)] hover:bg-black transition-all duration-200 cursor-pointer  ">
                Pay Now
              </button>
            </div>
          </div>

          {/* Right Chekout */}
          <div className="lg:col-span-5">
            <div className="border border-gray-300 p-4 rounded shadow ">
              <h5 className="flex items-center gap-2 Unbounded font-bold mb-3 border-b border-gray-300 p-2">
                <i className="bi bi-cart-fill text-[var(--prim-color)]"></i>
                Order Summary
              </h5>
              {cartItems === 0 ? (
                <p className="text-gray-500">Your Cart Is Empty</p>
              ) : (
                cartItems.map((item) => {
                  return (
                    <div
                      key={item.Id}
                      className="flex items-center mb-3 border-b border-gray-300 p-2">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="rounded w-25 h-25 mr-2 object-cover "
                      />
                      <div className="flex-grow-1">
                        <h3 className="font-bold line-clamp-1">{item.title}</h3>
                        <p className="text-[var(--prim-color)] text-xs font-bold Unbounded">
                          $
                          {(
                            parsePrice(item.price) * (item.quantity || 1)
                          ).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}

              <div className="flex justify-between text-sm pt-2 Unbounded">
                <span>Subtotal</span>

                <span className="text-[var(--prim-color)] font-bold  ">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between text-sm pt-2 Unbounded">
                <span>Shipping</span>

                <span className="text-[var(--prim-color)]  font-bold ">
                  FREE
                </span>
              </div>

              <div className="flex justify-between text-sm pt-2 Unbounded ">
                <span>Estimated Tax</span>
                <span className="text-red-600 font-bold">
                  ${tax.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between text-sm pt-2 Unbounded">
                <span>Total</span>

                <span className="text-[var(--prim-color)] font-bold">
                  ${total.toFixed(2)}
                </span>
              </div>

              <button
                type="submit"
                onClick={handlePlaceOrder}
                className="w-full mt-3 p-2 text-white bg-green-600  hover:bg-green-700 transition-all rounded duration-200 cursor-pointer  ">
                Place Order
              </button>

              <Link href="/Ui-components/pages/cart">
                <button
                  type="submit"
                  className="w-full mt-3 p-2 text-black border border-gray-300 bg-transparent rounded hover:bg-gray-200 transition-all duration-200 cursor-pointer  ">
                  Back to Cart
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
