"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowUpRight, ArrowRight, ArrowLeft, Plus, Play, Sun, Heart, Truck, RotateCcw, ShieldCheck, Headphones, Quote } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { PRODUCTS, COLOR_MAP } from "@/lib/products";
import { useCart } from "@/context/CartContext";

const categories = [
  { name: "Women", count: "120+ Items", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80" },
  { name: "Men", count: "95+ Items", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80", offset: true },
  { name: "Accessories", count: "60+ Items", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80" },
  { name: "Footwear", count: "80+ Items", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80", offset: true },
];

const newArrivals = PRODUCTS.slice(0, 4);
const bestsellers = [
  PRODUCTS.find((p) => p.id === 9)!,
  PRODUCTS.find((p) => p.id === 8)!,
  PRODUCTS.find((p) => p.id === 5)!,
  PRODUCTS.find((p) => p.id === 6)!,
  PRODUCTS.find((p) => p.id === 7)!,
];

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  const scrollBy = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 280, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-[#fafafa]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative w-full flex flex-col items-center justify-center text-center px-4 pt-12 md:pt-20 pb-8 max-w-[90rem] mx-auto">
        <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 w-32 h-32 items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="absolute inset-0 border-[1px] border-dashed border-zinc-300 rounded-full circular-text" />
            <button className="w-12 h-12 bg-white rounded-full shadow-sm border border-zinc-100 flex items-center justify-center z-10 hover:scale-105 transition-transform">
              <Play strokeWidth={1.5} className="w-5 h-5 ml-1 text-black" />
            </button>
          </div>
        </div>
        <h1 className="text-5xl md:text-[5.5rem] leading-[1.05] font-semibold tracking-tight max-w-4xl text-black">
          Elevate Your Style With<br />Bold Fashion
        </h1>
        <div className="hidden lg:flex absolute right-16 top-1/2 -translate-y-1/2 items-center">
          <div className="flex -space-x-3">
            <img className="w-12 h-12 rounded-full border-2 border-[#fafafa] object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" alt="Avatar" />
            <img className="w-12 h-12 rounded-full border-2 border-[#fafafa] object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80" alt="Avatar" />
            <div className="w-12 h-12 rounded-full border-2 border-[#fafafa] bg-black text-white flex items-center justify-center text-lg z-10">
              <Plus strokeWidth={1.5} className="w-5 h-5" />
            </div>
          </div>
        </div>
      </section>

      {/* Masonry Grid Gallery */}
      <section className="w-full px-6 md:px-12 mt-16 md:mt-24 mb-24">
        <div className="max-w-[90rem] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 items-start">
            <div className="flex flex-col gap-4 md:gap-6">
              <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden bg-orange-500">
                <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80" alt="Orange outfit" className="w-full h-full object-cover mix-blend-overlay opacity-60" />
              </div>
              <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden bg-orange-400">
                <img src="https://images.unsplash.com/photo-1514315384763-ba401779410f?auto=format&fit=crop&w=600&q=80" alt="Kid in colorful suit" className="w-full h-full object-cover mix-blend-overlay opacity-80" />
              </div>
            </div>
            <div className="flex flex-col gap-4 md:gap-6 md:mt-12">
              <div className="relative w-full aspect-[1/2] rounded-[2rem] overflow-hidden bg-emerald-500">
                <img src="https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?auto=format&fit=crop&w=600&q=80" alt="Green coat" className="w-full h-full object-cover mix-blend-overlay opacity-70" />
              </div>
            </div>
            <div className="flex flex-col gap-4 md:gap-6 items-center">
              <div className="w-8 h-8 text-orange-400 mb-2 hidden md:block">
                <Sun strokeWidth={1.5} className="w-full h-full" />
              </div>
              <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden bg-yellow-500">
                <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg" alt="Yellow hat" className="w-full h-full object-cover mix-blend-overlay opacity-80" />
              </div>
              <Link href="/shop" className="mt-4 bg-[#1a1a1a] text-white rounded-full px-8 py-4 flex items-center space-x-3 hover:bg-black transition-colors shadow-lg">
                <span className="text-base font-medium">Explore Collections</span>
                <ArrowUpRight strokeWidth={1.5} className="w-5 h-5 text-yellow-500" />
              </Link>
            </div>
            <div className="flex flex-col gap-4 md:gap-6 md:mt-12">
              <div className="relative w-full aspect-[2/3] rounded-[2rem] overflow-hidden bg-sky-400">
                <img src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=600&q=80" alt="Blue outfit" className="w-full h-full object-cover mix-blend-overlay opacity-80" />
              </div>
            </div>
            <div className="flex flex-col gap-4 md:gap-6">
              <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden bg-emerald-300">
                <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80" alt="Red glasses" className="w-full h-full object-cover mix-blend-overlay opacity-80" />
              </div>
              <div className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden bg-emerald-800">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" alt="Green suit" className="w-full h-full object-cover mix-blend-overlay opacity-60" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ① PROMO BANNER */}
      <section className="w-full px-6 md:px-12 mb-20">
        <div className="max-w-[90rem] mx-auto">
          <div className="promo-shimmer rounded-[2rem] px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="text-yellow-400 text-2xl">✦</span>
              <p className="text-white font-semibold text-base tracking-wide">
                SUMMER SALE — Up to <span className="text-yellow-400">50% OFF</span> on selected styles. Free shipping on orders over $80.
              </p>
            </div>
            <Link href="/shop" className="flex-shrink-0 bg-yellow-400 text-black font-semibold text-sm rounded-full px-6 py-2.5 hover:bg-yellow-300 transition-colors">
              Shop the Sale →
            </Link>
          </div>
        </div>
      </section>

      {/* ② SHOP BY CATEGORY */}
      <section className="w-full px-6 md:px-12 mb-24">
        <div className="max-w-[90rem] mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-medium mb-2">Browse</p>
              <h2 className="font-serif text-4xl md:text-5xl font-semibold text-black leading-tight">Shop by Category</h2>
            </div>
            <Link href="/shop" className="hidden md:flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-black transition-colors group">
              All Categories
              <ArrowRight strokeWidth={1.5} className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
            {categories.map((cat) => (
              <Link href="/shop" key={cat.name} className={`cat-card relative rounded-[1.75rem] overflow-hidden aspect-[3/4] cursor-pointer group ${cat.offset ? "md:mt-8" : ""}`}>
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                <div className="cat-overlay absolute inset-0 bg-black/20 flex flex-col justify-end p-6">
                  <span className="text-white/70 text-xs uppercase tracking-widest font-medium mb-1">{cat.count}</span>
                  <h3 className="text-white text-2xl font-serif font-semibold">{cat.name}</h3>
                  <div className="mt-3 flex items-center gap-2 text-white/90 text-sm font-medium">
                    Shop Now <ArrowUpRight strokeWidth={2} className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ③ NEW ARRIVALS */}
      <section className="w-full px-6 md:px-12 mb-24">
        <div className="max-w-[90rem] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-medium mb-2">Fresh Picks</p>
              <h2 className="font-serif text-4xl md:text-5xl font-semibold text-black leading-tight">New Arrivals</h2>
            </div>
            <div className="flex gap-6 items-center">
              <button className="tab-btn active text-sm font-medium text-zinc-900 pb-1">All</button>
              <button className="tab-btn text-sm font-medium text-zinc-400 pb-1 hover:text-zinc-700 transition-colors">Women</button>
              <button className="tab-btn text-sm font-medium text-zinc-400 pb-1 hover:text-zinc-700 transition-colors">Men</button>
              <button className="tab-btn text-sm font-medium text-zinc-400 pb-1 hover:text-zinc-700 transition-colors">Accessories</button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
            {newArrivals.map((p, idx) => (
              <Link href={`/shop/${p.id}`} key={p.id} className={`product-card flex flex-col cursor-pointer`}>
                <div className={`relative rounded-[1.5rem] overflow-hidden aspect-[3/4] bg-stone-100 mb-4 ${idx % 2 === 1 ? "md:mt-6" : ""}`}>
                  <img src={p.img} alt={p.name} className="card-img w-full h-full object-cover" />
                  {p.tag === "new" && (
                    <div className="absolute top-4 left-4">
                      <span className="badge-sale bg-yellow-400 text-black text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">New</span>
                    </div>
                  )}
                  {p.tag === "trending" && (
                    <div className="absolute top-4 left-4">
                      <span className="badge-sale bg-yellow-400 text-black text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">Trending</span>
                    </div>
                  )}
                  {p.origPrice && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-red-500 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">−{Math.round((1 - p.price / p.origPrice) * 100)}%</span>
                    </div>
                  )}
                  <button className="wishlist-btn absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-colors" onClick={(e) => e.preventDefault()}>
                    <Heart strokeWidth={1.5} className="w-4 h-4 text-zinc-600" />
                  </button>
                  <div className="quick-add absolute bottom-4 left-4 right-4">
                    <button
                      className="w-full bg-black text-white text-sm font-semibold rounded-full py-3 hover:bg-zinc-800 transition-colors"
                      onClick={(e) => {
                        e.preventDefault();
                        addToCart({ id: p.id, name: p.name, price: p.price, img: p.img, size: p.sizes[0] || "One Size", color: p.colors[0] });
                      }}
                    >
                      Quick Add
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-start justify-between">
                    <h3 className="text-sm font-semibold text-zinc-900 leading-tight">{p.name}</h3>
                    <div className="ml-2 text-right">
                      <span className="text-sm font-bold text-zinc-900 block">${p.price}</span>
                      {p.origPrice && <span className="text-xs line-through text-zinc-400">${p.origPrice}</span>}
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400">{p.colors.map((c) => c.charAt(0).toUpperCase() + c.slice(1)).join(" / ")}</p>
                  <div className="stars text-xs mt-1">
                    {"★".repeat(Math.floor(p.rating))}{p.rating % 1 >= 0.5 ? "★" : ""}
                    <span className="text-zinc-400 font-normal"> ({p.reviews})</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Link href="/shop" className="border border-zinc-300 rounded-full px-10 py-3.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all duration-300">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* ④ EDITORIAL CTA BANNER */}
      <section className="w-full px-6 md:px-12 mb-24">
        <div className="max-w-[90rem] mx-auto rounded-[2.5rem] overflow-hidden relative min-h-[480px] flex items-center">
          <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1800&q=80" alt="Editorial" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
          <div className="relative z-10 px-10 md:px-16 py-16 max-w-xl">
            <p className="text-yellow-400 text-xs uppercase tracking-[0.3em] font-semibold mb-4">Summer Collection &apos;25</p>
            <h2 className="font-serif text-white text-4xl md:text-6xl font-semibold leading-[1.1] mb-6">
              Dress for the<br />moment ahead.
            </h2>
            <p className="text-white/70 text-base mb-8 max-w-sm leading-relaxed">
              Effortless pieces made for warm evenings, spontaneous adventures, and every story worth telling.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/shop" className="bg-white text-black font-semibold rounded-full px-8 py-4 hover:bg-zinc-100 transition-colors text-sm">Shop Women</Link>
              <Link href="/shop" className="border border-white text-white font-semibold rounded-full px-8 py-4 hover:bg-white/10 transition-colors text-sm">Shop Men</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ⑤ BESTSELLERS HORIZONTAL SCROLL */}
      <section className="w-full px-6 md:px-12 mb-24">
        <div className="max-w-[90rem] mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-medium mb-2">Most Loved</p>
              <h2 className="font-serif text-4xl md:text-5xl font-semibold text-black leading-tight">Bestsellers</h2>
            </div>
            <div className="flex gap-3">
              <button onClick={() => scrollBy(-1)} className="w-10 h-10 rounded-full border border-zinc-300 flex items-center justify-center hover:bg-zinc-900 hover:border-zinc-900 hover:text-white transition-all">
                <ArrowLeft strokeWidth={2} className="w-4 h-4" />
              </button>
              <button onClick={() => scrollBy(1)} className="w-10 h-10 rounded-full border border-zinc-300 flex items-center justify-center hover:bg-zinc-900 hover:border-zinc-900 hover:text-white transition-all">
                <ArrowRight strokeWidth={2} className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div ref={scrollRef} className="flex gap-5 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1 snap-x snap-mandatory">
            {bestsellers.map((p, idx) => (
              <Link href={`/shop/${p.id}`} key={p.id} className={`product-card flex flex-col flex-shrink-0 w-56 snap-start cursor-pointer ${idx % 2 !== 0 ? "mt-6" : ""}`}>
                <div className="relative rounded-[1.5rem] overflow-hidden aspect-[3/4] bg-zinc-100 mb-3">
                  <img src={p.img} alt={p.name} className="card-img w-full h-full object-cover" />
                  {p.origPrice && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-red-500 text-white text-[9px] font-bold uppercase px-2 py-0.5 rounded-full">−{Math.round((1 - p.price / p.origPrice) * 100)}%</span>
                    </div>
                  )}
                  <button className="wishlist-btn absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center" onClick={(e) => e.preventDefault()}>
                    <Heart strokeWidth={1.5} className="w-3.5 h-3.5 text-zinc-600" />
                  </button>
                  <div className="quick-add absolute bottom-3 left-3 right-3">
                    <button
                      className="w-full bg-black text-white text-xs font-semibold rounded-full py-2.5"
                      onClick={(e) => {
                        e.preventDefault();
                        addToCart({ id: p.id, name: p.name, price: p.price, img: p.img, size: p.sizes[0] || "One Size", color: p.colors[0] });
                      }}
                    >
                      Quick Add
                    </button>
                  </div>
                </div>
                <h3 className="text-sm font-semibold text-zinc-900">{p.name}</h3>
                <div className="flex items-center justify-between mt-0.5">
                  <p className="text-xs text-zinc-400">{p.colors.slice(0, 2).map((c) => c.charAt(0).toUpperCase() + c.slice(1)).join(" / ")}</p>
                  <div className="text-right">
                    <span className="text-sm font-bold block">${p.price}</span>
                    {p.origPrice && <span className="text-xs line-through text-zinc-400">${p.origPrice}</span>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ⑥ USP / TRUST BADGES */}
      <section className="w-full px-6 md:px-12 mb-24">
        <div className="max-w-[90rem] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-[1.5rem] border border-zinc-100 p-6 flex flex-col items-center text-center gap-3 shadow-sm">
              <div className="w-12 h-12 bg-yellow-50 rounded-2xl flex items-center justify-center">
                <Truck strokeWidth={1.5} className="w-6 h-6 text-yellow-600" />
              </div>
              <h4 className="font-semibold text-sm text-zinc-900">Free Shipping</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">On all orders over $80. Fast and tracked delivery.</p>
            </div>
            <div className="bg-white rounded-[1.5rem] border border-zinc-100 p-6 flex flex-col items-center text-center gap-3 shadow-sm">
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center">
                <RotateCcw strokeWidth={1.5} className="w-6 h-6 text-emerald-600" />
              </div>
              <h4 className="font-semibold text-sm text-zinc-900">Easy Returns</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">30-day hassle-free return policy, no questions asked.</p>
            </div>
            <div className="bg-white rounded-[1.5rem] border border-zinc-100 p-6 flex flex-col items-center text-center gap-3 shadow-sm">
              <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center">
                <ShieldCheck strokeWidth={1.5} className="w-6 h-6 text-sky-600" />
              </div>
              <h4 className="font-semibold text-sm text-zinc-900">Secure Payment</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">SSL encrypted checkout. We never store card data.</p>
            </div>
            <div className="bg-white rounded-[1.5rem] border border-zinc-100 p-6 flex flex-col items-center text-center gap-3 shadow-sm">
              <div className="w-12 h-12 bg-violet-50 rounded-2xl flex items-center justify-center">
                <Headphones strokeWidth={1.5} className="w-6 h-6 text-violet-600" />
              </div>
              <h4 className="font-semibold text-sm text-zinc-900">24/7 Support</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">Our style team is always here to help you out.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ⑦ BRAND LOGOS MARQUEE */}
      <section className="w-full mb-24 overflow-hidden">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-zinc-400 font-medium mb-8">Trusted by fashion lovers worldwide</p>
        <div className="relative overflow-hidden">
          <div className="marquee-track flex gap-16 items-center whitespace-nowrap">
            {["VOGUE", "ELLE", "Harper's BAZAAR", "GQ", "HYPEBEAST", "REFINERY29", "W MAGAZINE", "VOGUE", "ELLE", "Harper's BAZAAR", "GQ", "HYPEBEAST", "REFINERY29", "W MAGAZINE"].map((name, i) => (
              <span key={i} className="brand-logo text-2xl font-serif font-bold text-zinc-800 flex-shrink-0">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ⑧ NEWSLETTER SIGNUP */}
      <section className="w-full px-6 md:px-12 mb-24">
        <div className="max-w-[90rem] mx-auto">
          <div className="bg-[#111] rounded-[2.5rem] px-8 md:px-16 py-16 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-md">
              <p className="text-yellow-400 text-xs uppercase tracking-[0.3em] font-semibold mb-3">Stay in the loop</p>
              <h2 className="font-serif text-white text-3xl md:text-4xl font-semibold leading-tight mb-3">
                Get early access to<br />new drops & sales.
              </h2>
              <p className="text-zinc-400 text-sm leading-relaxed">Join 40,000+ fashion lovers. Unsubscribe anytime.</p>
            </div>
            <div className="w-full md:w-auto flex-shrink-0 md:min-w-[380px]">
              <div className="flex bg-white/10 rounded-full p-1.5 border border-white/10">
                <input type="email" placeholder="your@email.com" className="nl-input flex-grow bg-transparent px-5 py-2.5 text-white placeholder-zinc-500 text-sm border-none outline-none" />
                <button className="flex-shrink-0 bg-yellow-400 text-black font-semibold rounded-full px-7 py-2.5 text-sm hover:bg-yellow-300 transition-colors">
                  Subscribe
                </button>
              </div>
              <p className="text-zinc-600 text-xs mt-3 px-2">No spam, ever. By subscribing you agree to our <a href="#" className="underline hover:text-zinc-400">Privacy Policy</a>.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL & NEXT SECTION */}
      <section className="w-full px-6 md:px-12">
        <div className="max-w-[90rem] mx-auto border-t border-zinc-200 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 items-start">
          <div className="flex flex-col max-w-md">
            <Quote strokeWidth={1.5} className="w-12 h-12 text-zinc-300 mb-6" />
            <p className="text-lg md:text-xl text-zinc-600 leading-relaxed font-medium">
              TrendZone&apos;s styles are fresh, bold, and exactly what I needed to upgrade my wardrobe. Loved the quality and vibe!
            </p>
            <div className="mt-6 flex items-center space-x-4">
              <span className="font-serif italic text-3xl text-yellow-600 tracking-tight">Rafi H.</span>
              <div className="h-0.5 w-12 bg-yellow-200" />
            </div>
          </div>
          <div className="flex flex-col md:pl-16">
            <div className="flex items-end justify-between border-b border-zinc-200 pb-4 mb-6">
              <div className="flex items-baseline space-x-4">
                <span className="text-6xl md:text-7xl font-light tracking-tight text-black">01</span>
                <span className="text-base text-zinc-500 uppercase tracking-widest font-medium">Lifestyle</span>
              </div>
              <Link href="/shop" className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
                <ArrowRight strokeWidth={1.5} className="w-8 h-8 text-black" />
              </Link>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-black max-w-sm leading-snug">
              Set Up Your Fashion With The Latest Trends
            </h2>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
