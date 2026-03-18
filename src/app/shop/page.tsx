"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Search, SlidersHorizontal, X, ChevronDown, Grid2X2, List, ShoppingBag, Heart } from "lucide-react";
import Link from "next/link";
import { PRODUCTS, COLOR_MAP, type Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";

const COLORS = [
  { name: "Black", key: "black", value: "#1a1a1a" },
  { name: "Camel", key: "camel", value: "#d4a853" },
  { name: "Sage", key: "sage", value: "#8a9e8a" },
  { name: "Blush", key: "blush", value: "#c9a89a" },
  { name: "Navy", key: "navy", value: "#4a6fa5" },
  { name: "Ivory", key: "ivory", value: "#f0ede6" },
  { name: "Rust", key: "rust", value: "#8b3a3a" },
];

const SIZES = ["XS", "S", "M", "L", "XL"];

export default function ShopPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedColors, setSelectedColors] = useState<Set<string>>(new Set());
  const [selectedSizes, setSelectedSizes] = useState<Set<string>>(new Set());
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const [priceRange, setPriceRange] = useState(500);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("default");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [gridView, setGridView] = useState(true);
  const { addToCart } = useCart();

  const filteredProducts = (() => {
    let results = [...PRODUCTS];
    if (searchTerm) {
      const s = searchTerm.toLowerCase();
      results = results.filter((p) => p.name.toLowerCase().includes(s) || p.category.toLowerCase().includes(s));
    }
    if (selectedCategory !== "all") results = results.filter((p) => p.category === selectedCategory);
    results = results.filter((p) => p.price <= priceRange);
    results = results.filter((p) => p.rating >= minRating);
    if (selectedSizes.size > 0) results = results.filter((p) => p.sizes.some((s) => selectedSizes.has(s)));
    if (selectedColors.size > 0) results = results.filter((p) => p.colors.some((c) => selectedColors.has(c)));
    if (selectedTags.size > 0) results = results.filter((p) => selectedTags.has(p.tag) || (selectedTags.has("sale") && p.origPrice));

    if (sortBy === "price-asc") results.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") results.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") results.sort((a, b) => b.rating - a.rating);
    else if (sortBy === "new") results.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));

    return results;
  })();

  const toggleSet = <T,>(set: Set<T>, item: T): Set<T> => {
    const next = new Set(set);
    if (next.has(item)) next.delete(item);
    else next.add(item);
    return next;
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setSelectedColors(new Set());
    setSelectedSizes(new Set());
    setSelectedTags(new Set());
    setPriceRange(500);
    setMinRating(0);
    setSortBy("default");
  };

  const hasActiveFilters = selectedCategory !== "all" || selectedColors.size > 0 || selectedSizes.size > 0 || selectedTags.size > 0 || priceRange < 500 || searchTerm;

  return (
    <main className="min-h-screen bg-[#f8f6f2]">
      <Navbar />
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-8">
        {/* Header */}
        <div className="mb-8 fade-up">
          <div className="breadcrumb mb-3 flex items-center gap-1 text-sm">
            <Link href="/" className="text-[var(--muted)] hover:text-[var(--ink)] text-xs">Home</Link>
            <span className="text-[var(--muted)] text-xs mx-1">/</span>
            <Link href="/shop" className="text-[var(--muted)] hover:text-[var(--ink)] text-xs">Shop</Link>
            <span className="text-[var(--muted)] text-xs mx-1">/</span>
            <span className="text-zinc-900 font-medium text-sm">All Collections</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-zinc-900">All Collections</h1>
              <p className="text-zinc-500 text-sm mt-1">Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                className="filter-toggle-btn flex items-center gap-2 border border-zinc-300 rounded-full px-5 py-2.5 text-sm font-medium hover:bg-zinc-100 transition-colors"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
              >
                <SlidersHorizontal strokeWidth={1.5} className="w-4 h-4" /> Filters
              </button>
              <select
                className="fi py-2.5 pl-4 pr-10 text-sm w-auto rounded-full border-zinc-300 cursor-pointer"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Sort: Featured</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="rating">Top Rated</option>
                <option value="new">Newest First</option>
              </select>
              <div className="hidden sm:flex border border-zinc-200 rounded-full overflow-hidden">
                <button onClick={() => setGridView(true)} className={`px-3 py-2 transition-colors ${gridView ? "bg-zinc-100" : "hover:bg-zinc-100"}`}>
                  <Grid2X2 strokeWidth={1.5} className="w-4 h-4" />
                </button>
                <button onClick={() => setGridView(false)} className={`px-3 py-2 transition-colors ${!gridView ? "bg-zinc-100" : "hover:bg-zinc-100"}`}>
                  <List strokeWidth={1.5} className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* FILTER SIDEBAR */}
          <aside className={`filter-sidebar w-64 flex-shrink-0 fade-up-2 ${isFilterOpen ? "open" : ""}`}>
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <span className="font-serif text-xl font-bold">Filters</span>
              <button onClick={() => setIsFilterOpen(false)}>
                <X strokeWidth={1.5} className="w-5 h-5" />
              </button>
            </div>

            {/* Search */}
            <div className="mb-7">
              <label className="fl">Search</label>
              <div className="relative">
                <input type="text" placeholder="Search products…" className="fi pr-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                <Search strokeWidth={1.5} className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400" />
              </div>
            </div>

            {/* Category */}
            <FilterSection title="Category">
              <div className="flex flex-wrap gap-2">
                {["all", "women", "men", "accessories", "footwear"].map((cat) => (
                  <button key={cat} className={`filter-chip ${selectedCategory === cat ? "active" : ""}`} onClick={() => setSelectedCategory(cat)}>
                    {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                ))}
              </div>
            </FilterSection>

            {/* Price */}
            <FilterSection title="Price Range">
              <div className="flex justify-between text-xs text-zinc-500 mb-3">
                <span>$0</span>
                <span className="font-semibold text-zinc-900">{priceRange >= 500 ? "Any price" : `Up to $${priceRange}`}</span>
              </div>
              <input type="range" min="0" max="500" value={priceRange} className="range-track" onChange={(e) => setPriceRange(Number(e.target.value))} />
            </FilterSection>

            {/* Color */}
            <FilterSection title="Color">
              <div className="flex flex-wrap gap-2">
                {COLORS.map((c) => (
                  <div
                    key={c.key}
                    className={`color-swatch ${selectedColors.has(c.key) ? "active" : ""}`}
                    style={{ background: c.value }}
                    title={c.name}
                    onClick={() => setSelectedColors(toggleSet(selectedColors, c.key))}
                  />
                ))}
              </div>
            </FilterSection>

            {/* Size */}
            <FilterSection title="Size">
              <div className="flex flex-wrap gap-2">
                {SIZES.map((s) => (
                  <button key={s} className={`filter-chip ${selectedSizes.has(s) ? "active" : ""}`} onClick={() => setSelectedSizes(toggleSet(selectedSizes, s))}>
                    {s}
                  </button>
                ))}
              </div>
            </FilterSection>

            {/* Rating */}
            <FilterSection title="Min. Rating">
              <div className="flex flex-col gap-2">
                {[{ v: 0, label: "All" }, { v: 4, label: "4+" }, { v: 4.5, label: "4.5+" }].map((r) => (
                  <label key={r.v} className="flex items-center gap-2 cursor-pointer text-sm">
                    <input type="radio" name="rating" value={r.v} checked={minRating === r.v} className="accent-zinc-900" onChange={() => setMinRating(r.v)} />
                    <span className="stars">★★★★★</span> {r.label}
                  </label>
                ))}
              </div>
            </FilterSection>

            {/* Tags */}
            <FilterSection title="Style Tags">
              <div className="flex flex-wrap gap-2">
                {["new", "sale", "trending"].map((t) => (
                  <button key={t} className={`filter-chip ${selectedTags.has(t) ? "active" : ""}`} onClick={() => setSelectedTags(toggleSet(selectedTags, t))}>
                    {t === "new" ? "New" : t === "sale" ? "On Sale" : "Trending"}
                  </button>
                ))}
              </div>
            </FilterSection>

            <button onClick={resetFilters} className="w-full border border-zinc-300 rounded-full py-2.5 text-sm font-medium text-zinc-600 hover:bg-zinc-100 transition-colors">
              Reset All Filters
            </button>
          </aside>

          {/* Filter Overlay (mobile) */}
          {isFilterOpen && (
            <div className="filter-overlay show" onClick={() => setIsFilterOpen(false)} />
          )}

          {/* PRODUCT GRID */}
          <div className="flex-1">
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mb-5">
                <span className="text-xs text-zinc-500 self-center">Active:</span>
                {selectedCategory !== "all" && <span className="filter-chip active text-xs py-1">{selectedCategory}</span>}
                {Array.from(selectedSizes).map((s) => <span key={s} className="filter-chip active text-xs py-1">Size: {s}</span>)}
                {Array.from(selectedColors).map((c) => <span key={c} className="filter-chip active text-xs py-1">{c}</span>)}
                {Array.from(selectedTags).map((t) => <span key={t} className="filter-chip active text-xs py-1">{t}</span>)}
                {priceRange < 500 && <span className="filter-chip active text-xs py-1">Max ${priceRange}</span>}
              </div>
            )}

            {filteredProducts.length > 0 ? (
              <div className={gridView ? "grid grid-cols-2 lg:grid-cols-3 gap-5" : "flex flex-col gap-5"}>
                {filteredProducts.map((p, i) => {
                  const discount = p.origPrice ? Math.round((1 - p.price / p.origPrice) * 100) : 0;
                  return (
                    <Link href={`/shop/${p.id}`} key={p.id} className="prod-card fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
                      <div className="relative overflow-hidden aspect-[3/4]">
                        <img src={p.img} alt={p.name} className="card-img w-full h-full object-cover" />
                        {p.tag === "new" && <span className="absolute top-4 left-4 badge bg-amber-400 text-black">New</span>}
                        {p.tag === "sale" && <span className="absolute top-4 left-4 badge bg-red-500 text-white">−{discount}%</span>}
                        {p.tag === "trending" && <span className="absolute top-4 left-4 badge bg-zinc-900 text-white">Trending</span>}
                        <button className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-colors" onClick={(e) => e.preventDefault()}>
                          <Heart strokeWidth={1.5} className="w-4 h-4 text-zinc-600" />
                        </button>
                        <div className="qa-btn absolute bottom-4 left-4 right-4">
                          <button
                            className="w-full bg-zinc-900 text-white text-xs font-semibold rounded-full py-3 hover:bg-zinc-700 transition-colors"
                            onClick={(e) => {
                              e.preventDefault();
                              addToCart({ id: p.id, name: p.name, price: p.price, img: p.img, size: p.sizes[0] || "One Size", color: p.colors[0] });
                            }}
                          >
                            Quick Add
                          </button>
                        </div>
                      </div>
                      <div className="p-4">
                        <p className="text-xs text-zinc-400 uppercase tracking-wide mb-1">{p.category}</p>
                        <h3 className="font-serif text-base font-bold text-zinc-900 mb-1 leading-tight">{p.name}</h3>
                        <div className="flex items-center justify-between">
                          <div className="flex items-baseline gap-2">
                            <span className="font-bold text-zinc-900">${p.price}</span>
                            {p.origPrice && <span className="text-xs line-through text-zinc-400">${p.origPrice}</span>}
                          </div>
                          <span className="text-amber-500 text-xs font-medium">
                            {"★".repeat(Math.floor(p.rating))} <span className="text-zinc-400 font-normal">({p.reviews})</span>
                          </span>
                        </div>
                        <div className="flex gap-1.5 mt-3">
                          {p.colors.slice(0, 4).map((c) => (
                            <div key={c} style={{ background: COLOR_MAP[c] || "#ccc" }} className="w-4 h-4 rounded-full border border-zinc-200" title={c} />
                          ))}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-24">
                <p className="font-serif text-2xl text-zinc-400">No products found</p>
                <p className="text-zinc-400 text-sm mt-2">Try adjusting your filters</p>
                <button onClick={resetFilters} className="mt-6 bg-zinc-900 text-white rounded-full px-8 py-3 text-sm font-medium hover:bg-zinc-700 transition-colors">
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="mb-7">
      <button className={`acc-btn ${open ? "open" : ""} w-full flex items-center justify-between cursor-pointer mb-3`} onClick={() => setOpen(!open)}>
        <span className="text-sm font-semibold">{title}</span>
        <ChevronDown strokeWidth={2} className="w-4 h-4 text-zinc-400" />
      </button>
      <div className={`acc-content ${open ? "open" : ""}`}>
        {children}
      </div>
    </div>
  );
}
