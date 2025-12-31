"use client";

import { useContextComponent } from "@/app/Context/ContextComponent";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Shop",
    href: "/Ui-components/Shop",
  },
  {
    label: "Pages",
    href: "/Ui-components/pages",
    dropdown: [
      { label: "Cart", href: "/Ui-components/pages/cart" },
      { label: "Wishlist", href: "/Ui-components/pages/wishlist" },
      { label: "Checkout", href: "/Ui-components/pages/checkout" },
    ],
  },
  {
    label: "Blog",
    href: "/Ui-components/Blog",
  },
  { label: "Contact Us", href: "/Ui-components/pages/contact" },
];

export default function BottomNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropDown, setOpenDropDown] = useState({});
  const [isFixed, setIsFixed] = useState(false);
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

  useEffect(() => {
    const handleScroll = () => {
      setIsFixed(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggledDropdown = (label) => {
    setOpenDropDown((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <div
      className={`w-full transition-all duration-700 ease-in-out z-[1000] border-b border-gray-300
      ${
        isFixed
          ? "fixed top-0 left-0 bg-white/90 backdrop-blur-md shadow-lg py-1 border-b border-gray-100 animate-slideIn"
          : "relative bg-white "
      }`}>
      <div className="flex items-center justify-between px-[8%] lg:px-[12%] text-gray-700 min-h-15 lg:min-h-[80px] ">
        <Link
          href="/"
          className={`text-3xl font-bold Merienda text-black hidden 
          ${isFixed ? "lg:block" : "lg:hidden"}`}>
          Electra<span className="text-(--prim-color)">Store</span>
        </Link>

        <nav className="hidden lg:flex menu-link relative  z-[1000] ">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.label} className="relative group">
                <Link
                  href={link.href}
                  className="flex items-center gap-1 px-4 py-2 text-gray-700 hover:text-[var(--prim-color)]">
                  {link.label} <i className="ri-arrow-down-s-line"></i>
                </Link>
                <div className="absolute top-full left-0 hidden group-hover:block bg-white shadow-xl border border-gray-100 min-w-[180px] py-2">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block px-4 py-2 hover:bg-[var(--light-color)] hover:text-[var(--prim-color)] font-semibold">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="text-gray-700 px-4 py-2 hover:text-[var(--prim-color)]">
                {link.label}
              </Link>
            )
          )}
        </nav>

        <button className="nav-button cursor-pointer font-bold bg-[var(--prim-color)] text-white p-3 hidden lg:flex rounded-md">
          <i className="bi bi-telephone pe-2"></i>01- 234 567 890
        </button>

        <div className="w-full lg:hidden flex items-center justify-between py-4">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-3xl text-[var(--prim-color)] focus:outline-none">
            <i className="ri-menu-line"></i>
          </button>

          <div className="flex items-center gap-6">
            <Link href="/Ui-components/pages/wishlist" className="relative">
              <i className="bi bi-heart text-2xl text-gray-600"></i>
              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-1 bg-[var(--prim-color)] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link href="/Ui-components/pages/cart" className="relative">
              <i className="bi bi-cart text-2xl text-gray-600"></i>
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-1 bg-[var(--prim-color)] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <nav className="flex flex-col px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <div key={link.label}>
                {link.dropdown ? (
                  <>
                    <button
                      onClick={() => toggledDropdown(link.label)}
                      className="flex items-center justify-between w-full px-2 py-3 font-medium border-b cursor-pointer border-gray-50">
                      {link.label}
                      <i
                        className={`ri-arrow-down-s-line transition-transform ${
                          openDropDown[link.label] ? "rotate-180" : ""
                        }`}></i>
                    </button>
                    {openDropDown[link.label] && (
                      <div className="pl-4 flex flex-col bg-gray-50">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            className="py-2 px-2 hover:text-[var(--prim-color)]">
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className="block px-2 py-3 font-medium border-b border-gray-50 hover:text-[var(--prim-color)]">
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}

// const navLinks = [
//   { label: "Home", href: "/" },
//   {
//     label: "Shop",
//     href: "/Ui-components/Shop",
//   },
//   {
//     label: "Pages",
//     href: "/Ui-components/pages",
//     dropdown: [
//       { label: "Cart", href: "/Ui-components/pages/cart" },
//       { label: "Wishlist", href: "/Ui-components/pages/wishlist" },
//       { label: "Checkout", href: "/Ui-components/pages/checkout" },
//       { label: "Account", href: "/Ui-components/pages/account" },
//     ],
//   },
//   {
//     label: "Blog",
//     href: "/Ui-components/Blog",
//   },
//   { label: "Contact Us", href: "/Ui-components/pages/contact" },
// ];
