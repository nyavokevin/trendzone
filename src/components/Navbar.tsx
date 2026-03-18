"use client";

import Link from "next/link";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount, openCart } = useCart();

  return (
    <nav className="md:px-12 flex w-full max-w-[90rem] mx-auto pt-6 pr-6 pb-6 pl-6 items-center justify-between bg-[#fafafa]/95 sticky top-0 z-50 backdrop-blur-md border-b border-zinc-100">
      <Link href="/" className="text-2xl font-semibold tracking-tight font-serif">
        TrendZone
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex space-x-10">
        <Link href="/" className="text-base font-medium text-zinc-900">Home</Link>
        <Link href="/shop" className="text-base font-medium text-zinc-600 hover:text-zinc-900 transition-colors">Shop</Link>
        <Link href="/shop" className="text-base font-medium text-zinc-600 hover:text-zinc-900 transition-colors">New Arrival</Link>
        <a href="#" className="text-base font-medium text-zinc-600 hover:text-zinc-900 transition-colors">Contact</a>
        <a href="#" className="text-base font-medium text-zinc-600 hover:text-zinc-900 transition-colors">About Us</a>
      </div>

      {/* Icons */}
      <div className="flex items-center space-x-6">
        <button className="text-zinc-700 hover:text-black transition-colors">
          <Search strokeWidth={1.5} className="w-5 h-5" />
        </button>
        <button
          onClick={openCart}
          className="text-zinc-700 hover:text-black transition-colors relative"
        >
          <ShoppingBag strokeWidth={1.5} className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-yellow-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
        <button className="hidden md:block border border-zinc-300 rounded-full px-7 py-2.5 text-base font-medium hover:bg-zinc-100 transition-colors">
          Sign In
        </button>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-zinc-700"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg p-6 md:hidden flex flex-col space-y-4 z-50">
          <Link href="/" className="text-base font-medium text-zinc-900" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link href="/shop" className="text-base font-medium text-zinc-600" onClick={() => setIsMenuOpen(false)}>Shop</Link>
          <Link href="/shop" className="text-base font-medium text-zinc-600" onClick={() => setIsMenuOpen(false)}>New Arrival</Link>
          <a href="#" className="text-base font-medium text-zinc-600">Contact</a>
          <a href="#" className="text-base font-medium text-zinc-600">About Us</a>
        </div>
      )}
    </nav>
  );
}
