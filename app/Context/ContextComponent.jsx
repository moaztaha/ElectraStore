"use client";
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const ContextComponent = createContext();

export const ContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(cart);
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
    window.dispatchEvent(new Event("storageUpdate"));
  }, [cartItems]);

  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    setWishlistItems(wishlist);
  }, []);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
    window.dispatchEvent(new Event("storageUpdate"));
  }, [wishlistItems]);

  const handleAddToCart = (product) => {
    const exist = cartItems.find((item) => item.Id === product.Id);
    if (exist) {
      toast(`${product.title} already in cart!`, {
        icon: "⚠️",
        style: {
          border: "1px solid #facc15",
          padding: "16px",
          color: "#333",
          background: "#fff",
        },
      });
      return;
    }
    setCartItems((prev) => [...prev, { ...product, quantity: 1 }]);
    toast.success(`${product.title} added to cart!`);
  };

  const handleAddToWishlist = (product) => {
    const exist = wishlistItems.find((item) => item.Id === product.Id);
    if (exist) {
      toast(`${product.title} already in wishlist!`, {
        icon: "⚠️",
        style: {
          border: "1px solid #facc15",
          padding: "16px",
          color: "#333",
          background: "#fff",
        },
      });
      return;
    }
    setWishlistItems((prev) => [...prev, { ...product, quantity: 1 }]);
    toast.success(`${product.title} added to wishlist!`);
  };

  const handleRemoveCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.Id !== productId));
    toast.success("Product removed from cart");
  };

  const handleRemoveWishlist = (productId) => {
    setWishlistItems((prev) => prev.filter((item) => item.Id !== productId));
    toast.success("Product removed from wishlist");
  };

  const handleQtyChange = (productId, quantity) => {
    if (quantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) => (item.Id === productId ? { ...item, quantity } : item))
    );
  };

  return (
    <ContextComponent.Provider
      value={{
        cartItems,
        handleAddToCart,
        handleRemoveCart,
        handleRemoveWishlist,
        handleQtyChange,
        handleAddToWishlist,
        wishlistItems
      }}>
      {children}
    </ContextComponent.Provider>
  );
};
export const useContextComponent = () => useContext(ContextComponent);
