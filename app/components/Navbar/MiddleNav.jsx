"use client";

import { useContextComponent } from "@/app/Context/ContextComponent";
import Link from "next/link";
import { useEffect, useState } from "react";
import SearchResults from "./SearchResults";

export default function MiddleNav() {
  const { cartItems, wishlistItems } = useContextComponent();
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    setCartCount(
      cartItems?.reduce((sum, item) => sum + (item.quantity || 1), 0)
    );
  }, [cartItems]);

  useEffect(() => {
    setWishlistCount(
      wishlistItems?.reduce((sum, item) => sum + (item.quantity || 1), 0)
    );
  }, [wishlistItems]);

  return (
    <div className="w-full border-b border-gray-300 relative shadow-sm ">
      <div className="flex items-center justify-between px-[8%] lg:px-[12%] py-5">
        {/* Logo */}
        <Link href="#" className="text-3xl font-bold Merienda text-black ">
          Electra<span className="text-[var(--prim-color)]">Store</span>
        </Link>

        {/* Search */}
        <div className="flex-1 ms-6 mx-0 lg:mx-6 max-w-xl relative hidden md:flex lg:flex ">
          <SearchResults />
          <button className="bg-[var(--prim-color)] text-white px-3  rounded-r cursor-pointer">
            <i className="bi bi-search"></i>
          </button>

          <div className="hidden lg:flex text-sm bg-white items-center ps-4 rounded-lg border border-gray-400 ml-5">
            <i className="bi bi-geo-alt text-lg text-[var(--prim-color)]"></i>
            <select
              className="px-3 rounded-lg text-[var(--prim-color)] font-semibold focus:border-[var(--prim-color)] cursor-pointer outline-none"
              defaultValue="Cairo">
              <option>Cairo</option>
              <option>Alexandria</option>
            </select>
          </div>
        </div>

        <div className=" hidden lg:flex  items-center gap-4">
          {/* Wishlist */}
          <button className="relative cursor-pointer">
            <Link href="/Ui-components/pages/wishlist">
              <i className="bi bi-heart text-xl text-gray-600 hover:text-[var(--prim-color)] transition"></i>
              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-1 bg-[var(--prim-color)] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>
          </button>
          {/* Cart */}
          <button className="relative cursor-pointer">
            <Link href="/Ui-components/pages/cart">
              <i className="bi bi-cart text-xl text-gray-600 hover:text-[var(--prim-color)] transition"></i>
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-1 bg-[var(--prim-color)] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </button>
          {/* <AuthButtons /> */}
          {/* <div className="flex items center gap-3">
            <SignInButton mode="redirect">
              <button>Sign-in</button>
            </SignInButton>
            <SignUpButton mode="redirect">
              <button>Sign-up</button>
            </SignUpButton>
            <UserButton/>
          </div> */}
        </div>
      </div>
    </div>
  );
}
