"use client";

import { Heart, ShoppingBag, ArrowUpRight } from "lucide-react";
import Image from "next/image";

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  isNew?: boolean;
  isSale?: boolean;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="product-card flex flex-col cursor-pointer group">
      <div className="relative rounded-[1.5rem] overflow-hidden aspect-[3/4] bg-stone-100 mb-4">
        <Image 
          src={product.image} 
          alt={product.name} 
          fill
          className="card-img object-cover"
        />
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && (
            <span className="badge-sale bg-yellow-400 text-black text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
              New
            </span>
          )}
          {product.isSale && (
            <span className="bg-red-500 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
              Sale
            </span>
          )}
        </div>
        
        {/* Wishlist Button */}
        <button className="wishlist-btn absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-colors">
          <Heart strokeWidth={1.5} className="w-4 h-4 text-zinc-600" />
        </button>
        
        {/* Quick Add */}
        <div className="quick-add absolute bottom-4 left-4 right-4">
          <button className="w-full bg-white/95 backdrop-blur-sm text-zinc-900 font-medium py-3 rounded-full flex items-center justify-center gap-2 hover:bg-white transition-colors shadow-lg">
            <ShoppingBag strokeWidth={1.5} className="w-4 h-4" />
            Quick Add
          </button>
        </div>
      </div>
      
      {/* Product Info */}
      <div className="flex flex-col gap-1">
        <span className="text-xs text-zinc-400 uppercase tracking-wide">{product.category}</span>
        <h3 className="font-medium text-zinc-900 group-hover:text-yellow-600 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-zinc-400 line-through">${product.originalPrice}</span>
          )}
        </div>
        <div className="flex items-center gap-1 mt-1">
          <span className="stars text-xs">★ ★ ★ ★ ★</span>
          <span className="text-xs text-zinc-400">({product.rating})</span>
        </div>
      </div>
    </div>
  );
}
