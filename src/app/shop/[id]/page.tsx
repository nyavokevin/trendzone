"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Heart, ShoppingBag, Truck, RotateCcw, ShieldCheck, ChevronDown } from "lucide-react";
import { PRODUCTS, COLOR_MAP, getStarsWithEmpty } from "@/lib/products";
import { useCart } from "@/context/CartContext";

const FAKE_REVIEWS = [
  { name: "Sofia M.", stars: 5, text: "Absolutely love this piece! The quality is exceptional and it fits perfectly. Will definitely order again.", date: "2 days ago" },
  { name: "James T.", stars: 4, text: "Great product, fast delivery. The color is exactly as shown in the photos.", date: "1 week ago" },
  { name: "Layla R.", stars: 5, text: "Stunning quality for the price. Received many compliments!", date: "2 weeks ago" },
];

export default function ProductDetailPage() {
  const params = useParams();
  const id = Number(params.id);
  const product = PRODUCTS.find((p) => p.id === id);
  const { addToCart, showToast } = useCart();

  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || "");
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [mainImg, setMainImg] = useState(product?.imgs[0] || "");
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string>("details");

  if (!product) {
    return (
      <main className="min-h-screen bg-[#f8f6f2]">
        <Navbar />
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-24 text-center">
          <h1 className="font-serif text-4xl font-bold text-zinc-900 mb-4">Product Not Found</h1>
          <p className="text-zinc-500 mb-8">The product you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/shop" className="bg-zinc-900 text-white rounded-full px-8 py-3 text-sm font-semibold hover:bg-zinc-700 transition-colors">
            Back to Shop
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const discount = product.origPrice ? Math.round((1 - product.price / product.origPrice) * 100) : 0;
  const stars = getStarsWithEmpty(product.rating);

  const handleAddToCart = () => {
    if (product.sizes.length > 0 && !selectedSize) {
      showToast("Please select a size");
      return;
    }
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      size: selectedSize || "One Size",
      color: selectedColor,
      qty,
    });
  };

  const handleBuyNow = () => {
    if (product.sizes.length > 0 && !selectedSize) {
      showToast("Please select a size");
      return;
    }
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      size: selectedSize || "One Size",
      color: selectedColor,
      qty,
    });
    window.location.href = "/checkout";
  };

  // Related products
  const related = PRODUCTS.filter((pp) => pp.id !== product.id && pp.category === product.category).slice(0, 4);
  if (related.length < 4) {
    related.push(...PRODUCTS.filter((pp) => pp.id !== product.id && !related.find((r) => r.id === pp.id)).slice(0, 4 - related.length));
  }

  const toggleAccordion = (key: string) => {
    setOpenAccordion(openAccordion === key ? "" : key);
  };

  return (
    <main className="min-h-screen bg-[#f8f6f2]">
      <Navbar />
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-8">
        {/* Breadcrumb */}
        <div className="breadcrumb mb-6 fade-up flex items-center gap-1 text-sm">
          <Link href="/" className="text-[var(--muted)] hover:text-[var(--ink)] text-xs">Home</Link>
          <span className="text-[var(--muted)] text-xs mx-1">/</span>
          <Link href="/shop" className="text-[var(--muted)] hover:text-[var(--ink)] text-xs">Collection</Link>
          <span className="text-[var(--muted)] text-xs mx-1">/</span>
          <span className="text-zinc-900 font-medium text-sm">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Images */}
          <div className="fade-up">
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] bg-zinc-100 mb-4">
              <img src={mainImg} alt={product.name} className="w-full h-full object-cover" />
              <button className="absolute top-5 right-5 w-11 h-11 bg-white/90 rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-colors">
                <Heart strokeWidth={1.5} className="w-5 h-5 text-zinc-600" />
              </button>
              {product.tag && (
                <div className="absolute top-5 left-5">
                  {product.tag === "new" && <span className="badge bg-amber-100 text-amber-700">New</span>}
                  {product.tag === "sale" && <span className="badge bg-red-500 text-white">−{discount}%</span>}
                  {product.tag === "trending" && <span className="badge bg-zinc-100 text-zinc-700">Trending</span>}
                </div>
              )}
            </div>
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.imgs.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className={`img-thumb ${mainImg === img ? "active" : ""}`}
                  onClick={() => setMainImg(img)}
                  alt={`${product.name} view ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="fade-up-2 flex flex-col">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs uppercase tracking-widest font-semibold text-zinc-400">{product.category}</span>
              {product.tag && (
                <span className={`badge ${product.tag === "new" ? "bg-amber-100 text-amber-700" : product.tag === "sale" ? "bg-red-100 text-red-600" : "bg-zinc-100 text-zinc-700"}`}>
                  {product.tag}
                </span>
              )}
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-zinc-900 mb-3">{product.name}</h1>
            <div className="flex items-center gap-3 mb-4">
              <span className="stars text-base">{stars}</span>
              <span className="text-sm text-zinc-500">{product.reviews} reviews</span>
              <span className="text-xs text-zinc-300">|</span>
              <span className="text-xs font-medium text-emerald-600">✓ In Stock</span>
            </div>
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-zinc-900">${product.price}</span>
              {product.origPrice && (
                <>
                  <span className="text-lg line-through text-zinc-400">${product.origPrice}</span>
                  <span className="badge bg-red-500 text-white">−{discount}%</span>
                </>
              )}
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed mb-7">{product.desc}</p>

            {/* Color */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold">Color: <span className="font-normal text-zinc-500">{selectedColor}</span></span>
              </div>
              <div className="flex gap-3">
                {product.colors.map((c) => (
                  <div
                    key={c}
                    className={`cd-swatch ${selectedColor === c ? "active" : ""}`}
                    style={{ background: COLOR_MAP[c] || "#ccc", width: 34, height: 34, borderRadius: "50%", cursor: "pointer", border: selectedColor === c ? "2.5px solid var(--ink)" : "2.5px solid transparent", transition: "all 0.2s", transform: selectedColor === c ? "scale(1.12)" : "scale(1)" }}
                    title={c}
                    onClick={() => setSelectedColor(c)}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-7">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold">Size: <span className="font-normal text-zinc-500">{selectedSize || "Select a size"}</span></span>
                <button className="text-xs text-zinc-400 hover:text-zinc-700 underline underline-offset-2">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.length > 0 ? (
                  product.sizes.map((s) => (
                    <button
                      key={s}
                      className={`size-btn ${selectedSize === s ? "active" : ""}`}
                      onClick={() => setSelectedSize(s)}
                    >
                      {s}
                    </button>
                  ))
                ) : (
                  <span className="text-sm text-zinc-400">One size</span>
                )}
              </div>
            </div>

            {/* Qty + Add to Cart */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-3 border border-zinc-200 rounded-[1rem] p-1.5">
                <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span className="w-8 text-center font-semibold text-sm">{qty}</span>
                <button className="qty-btn" onClick={() => setQty(qty + 1)}>+</button>
              </div>
              <button onClick={handleAddToCart} className="flex-1 bg-zinc-900 text-white rounded-[1rem] py-4 text-sm font-semibold hover:bg-zinc-700 transition-colors flex items-center justify-center gap-2">
                <ShoppingBag strokeWidth={1.5} className="w-4 h-4" />
                Add to Cart
              </button>
              <button onClick={handleBuyNow} className="flex-1 bg-amber-500 text-white rounded-[1rem] py-4 text-sm font-semibold hover:bg-amber-400 transition-colors">
                Buy Now
              </button>
            </div>

            {/* Delivery info */}
            <div className="bg-zinc-50 rounded-[1.25rem] p-4 flex flex-col gap-3 mb-7 border border-zinc-100">
              <div className="flex items-center gap-3 text-sm">
                <Truck strokeWidth={1.5} className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span className="text-zinc-600">Free delivery on orders over <span className="font-semibold text-zinc-900">$80</span> · Est. 3–5 days</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <RotateCcw strokeWidth={1.5} className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span className="text-zinc-600">Free 30-day returns</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <ShieldCheck strokeWidth={1.5} className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span className="text-zinc-600">2-year quality guarantee</span>
              </div>
            </div>

            {/* Accordion */}
            <div className="border-t border-zinc-100">
              <div className="py-4 border-b border-zinc-100">
                <button className={`acc-btn ${openAccordion === "details" ? "open" : ""} w-full flex items-center justify-between text-sm font-semibold`} onClick={() => toggleAccordion("details")}>
                  Product Details <ChevronDown strokeWidth={2} className="w-4 h-4 text-zinc-400" />
                </button>
                <div className={`acc-content ${openAccordion === "details" ? "open" : ""} pt-3`}>
                  <ul className="text-sm text-zinc-500 flex flex-col gap-1.5">
                    {product.specs.map((s, i) => (
                      <li key={i} className="flex items-start gap-2"><span className="text-zinc-300">·</span>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="py-4 border-b border-zinc-100">
                <button className={`acc-btn ${openAccordion === "care" ? "open" : ""} w-full flex items-center justify-between text-sm font-semibold`} onClick={() => toggleAccordion("care")}>
                  Care Instructions <ChevronDown strokeWidth={2} className="w-4 h-4 text-zinc-400" />
                </button>
                <div className={`acc-content ${openAccordion === "care" ? "open" : ""} pt-3`}>
                  <p className="text-sm text-zinc-500">Machine wash cold, gentle cycle. Do not bleach. Tumble dry low. Iron on medium heat if needed. Do not dry clean.</p>
                </div>
              </div>
              <div className="py-4">
                <button className={`acc-btn ${openAccordion === "reviews" ? "open" : ""} w-full flex items-center justify-between text-sm font-semibold`} onClick={() => toggleAccordion("reviews")}>
                  Customer Reviews <ChevronDown strokeWidth={2} className="w-4 h-4 text-zinc-400" />
                </button>
                <div className={`acc-content ${openAccordion === "reviews" ? "open" : ""} pt-3`}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-4xl font-bold text-zinc-900">{product.rating}</span>
                    <div>
                      <div className="stars text-xl">{getStarsWithEmpty(product.rating)}</div>
                      <p className="text-xs text-zinc-400 mt-0.5">Based on {product.reviews} reviews</p>
                    </div>
                  </div>
                  {FAKE_REVIEWS.map((r, i) => (
                    <div key={i} className="border-t border-zinc-100 pt-4 mb-4">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 bg-zinc-100 rounded-full flex items-center justify-center text-xs font-bold">{r.name[0]}</div>
                          <span className="text-sm font-semibold">{r.name}</span>
                        </div>
                        <span className="text-xs text-zinc-400">{r.date}</span>
                      </div>
                      <div className="stars text-xs mb-1">{"★".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</div>
                      <p className="text-sm text-zinc-500">{r.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <h2 className="font-serif text-3xl font-bold mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {related.map((rp) => (
              <Link href={`/shop/${rp.id}`} key={rp.id} className="prod-card cursor-pointer">
                <div className="relative overflow-hidden aspect-[3/4]">
                  <img src={rp.img} className="card-img w-full h-full object-cover" alt={rp.name} />
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-sm font-bold mb-1">{rp.name}</h3>
                  <span className="font-bold text-sm">${rp.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
