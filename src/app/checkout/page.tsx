"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Truck, CreditCard, Smartphone, Lock, ShieldCheck, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";

const PROMO_CODES: Record<string, number> = { TREND20: 0.2, STYLE10: 0.1, WELCOME15: 0.15 };

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();

  // Step state
  const [step, setStep] = useState<"delivery" | "payment" | "confirm">("delivery");

  // Delivery form
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState("United States");
  const [apt, setApt] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [deliveryPrice, setDeliveryPrice] = useState(0);
  const [deliveryLabel, setDeliveryLabel] = useState("Standard Shipping");
  const [deliveryETA, setDeliveryETA] = useState("5–7 business days");

  // Payment
  const [payMethod, setPayMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [promoMsg, setPromoMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [promoDiscount, setPromoDiscount] = useState(0);

  // Confirm
  const [orderNumber, setOrderNumber] = useState("");

  const subtotal = cartTotal;
  const tax = subtotal * 0.08;
  const total = Math.max(0, subtotal + tax + deliveryPrice - promoDiscount);

  const selectDelivery = (method: string, price: number, label: string, eta: string) => {
    setDeliveryMethod(method);
    setDeliveryPrice(price);
    setDeliveryLabel(label);
    setDeliveryETA(eta);
  };

  const goToPayment = () => {
    if (!fname || !email || !address) return;
    setStep("payment");
    window.scrollTo(0, 0);
  };

  const backToDelivery = () => {
    setStep("delivery");
    window.scrollTo(0, 0);
  };

  const formatCardNum = (val: string) => {
    const v = val.replace(/\D/g, "").substring(0, 16);
    return v.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExp = (val: string) => {
    const v = val.replace(/\D/g, "");
    if (v.length >= 2) return v.substring(0, 2) + " / " + v.substring(2, 4);
    return v;
  };

  const applyPromo = () => {
    const code = promoCode.toUpperCase().trim();
    if (PROMO_CODES[code]) {
      const discount = subtotal * PROMO_CODES[code];
      setPromoDiscount(discount);
      setPromoMsg({ text: `✓ "${code}" applied — ${PROMO_CODES[code] * 100}% off!`, ok: true });
    } else {
      setPromoDiscount(0);
      setPromoMsg({ text: "✗ Invalid promo code. Try TREND20, STYLE10 or WELCOME15.", ok: false });
    }
  };

  const placeOrder = () => {
    if (payMethod === "card") {
      const num = cardNumber.replace(/\s/g, "");
      if (num.length < 16 || !cardExp || !cardCvv) return;
    }
    setOrderNumber("#TZ" + Math.floor(100000 + Math.random() * 900000));
    setStep("confirm");
    clearCart();
    window.scrollTo(0, 0);
  };

  const stepStatus = (s: "delivery" | "payment" | "confirm") => {
    const order = ["delivery", "payment", "confirm"];
    const idx = order.indexOf(s);
    const curIdx = order.indexOf(step);
    if (idx < curIdx) return "done";
    if (idx === curIdx) return "current";
    return "pending";
  };

  return (
    <main className="min-h-screen bg-[#f8f6f2]">
      <Navbar />
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-8">
        {/* Breadcrumb */}
        <div className="breadcrumb mb-6 flex items-center gap-1 text-sm">
          <Link href="/shop" className="text-[var(--muted)] hover:text-[var(--ink)] text-xs">Shop</Link>
          <span className="text-[var(--muted)] text-xs mx-1">/</span>
          <span className="text-zinc-900 font-medium text-sm">Checkout</span>
        </div>
        <h1 className="font-serif text-4xl font-bold mb-10">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center gap-0 mb-12 max-w-lg">
          <div className="flex flex-col items-center gap-1">
            <div className="step-dot done">✓</div>
            <span className="text-xs font-medium text-zinc-500">Cart</span>
          </div>
          <div className={`step-line flex-1 mx-2 ${stepStatus("delivery") === "done" || stepStatus("payment") !== "pending" ? "done" : ""}`} />
          <div className="flex flex-col items-center gap-1">
            <div className={`step-dot ${stepStatus("delivery") === "current" ? "current" : stepStatus("delivery") === "done" ? "done" : "pending"}`}>
              {stepStatus("delivery") === "done" ? "✓" : "2"}
            </div>
            <span className={`text-xs ${step === "delivery" ? "font-semibold text-zinc-900" : "font-medium text-zinc-500"}`}>Delivery</span>
          </div>
          <div className={`step-line flex-1 mx-2 ${stepStatus("payment") === "done" ? "done" : ""}`} />
          <div className="flex flex-col items-center gap-1">
            <div className={`step-dot ${stepStatus("payment") === "current" ? "current" : stepStatus("payment") === "done" ? "done" : "pending"}`}>
              {stepStatus("payment") === "done" ? "✓" : "3"}
            </div>
            <span className={`text-xs ${step === "payment" ? "font-semibold text-zinc-900" : "font-medium text-zinc-400"}`}>Payment</span>
          </div>
          <div className={`step-line flex-1 mx-2 ${step === "confirm" ? "done" : ""}`} />
          <div className="flex flex-col items-center gap-1">
            <div className={`step-dot ${step === "confirm" ? "current" : "pending"}`}>4</div>
            <span className="text-xs font-medium text-zinc-400">Confirm</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12">
          {/* FORMS */}
          <div>
            {/* DELIVERY STEP */}
            {step === "delivery" && (
              <div className="fade-up">
                <div className="mb-8">
                  <h2 className="font-serif text-2xl font-bold mb-6">Contact Information</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div><label className="fl">First Name</label><input className="fi" value={fname} onChange={(e) => setFname(e.target.value)} placeholder="Jane" /></div>
                    <div><label className="fl">Last Name</label><input className="fi" value={lname} onChange={(e) => setLname(e.target.value)} placeholder="Doe" /></div>
                    <div className="sm:col-span-2"><label className="fl">Email Address</label><input className="fi" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@email.com" type="email" /></div>
                    <div className="sm:col-span-2"><label className="fl">Phone Number</label><input className="fi" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" /></div>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="font-serif text-2xl font-bold mb-6">Shipping Address</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2"><label className="fl">Street Address</label><input className="fi" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="123 Fashion Lane" /></div>
                    <div><label className="fl">City</label><input className="fi" value={city} onChange={(e) => setCity(e.target.value)} placeholder="New York" /></div>
                    <div><label className="fl">State / Province</label><input className="fi" value={state} onChange={(e) => setState(e.target.value)} placeholder="NY" /></div>
                    <div><label className="fl">ZIP / Postal Code</label><input className="fi" value={zip} onChange={(e) => setZip(e.target.value)} placeholder="10001" /></div>
                    <div>
                      <label className="fl">Country</label>
                      <select className="fi" value={country} onChange={(e) => setCountry(e.target.value)}>
                        {["United States", "Canada", "United Kingdom", "France", "Germany", "Australia", "Japan", "Other"].map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2"><label className="fl">Apartment, Suite, etc. (optional)</label><input className="fi" value={apt} onChange={(e) => setApt(e.target.value)} placeholder="Apt 4B" /></div>
                  </div>
                </div>

                <div className="mb-10">
                  <h2 className="font-serif text-2xl font-bold mb-6">Delivery Method</h2>
                  <div className="flex flex-col gap-3">
                    {[
                      { key: "standard", label: "Standard Shipping", desc: "Delivered in 5–7 business days", price: 0, eta: "5–7 business days" },
                      { key: "express", label: "Express Shipping", desc: "Delivered in 2–3 business days", price: 12, eta: "2–3 business days" },
                      { key: "overnight", label: "Overnight Delivery", desc: "Next business day by 12:00 PM", price: 24, eta: "Next business day", badge: "Fastest" },
                      { key: "pickup", label: "Store Pickup", desc: "Pick up at 456 Style Ave, New York · Ready in 2h", price: 0, eta: "Ready in 2 hours" },
                    ].map((opt) => (
                      <div
                        key={opt.key}
                        className={`del-opt ${deliveryMethod === opt.key ? "active" : ""}`}
                        onClick={() => selectDelivery(opt.key, opt.price, opt.label, opt.eta)}
                      >
                        <div className="del-radio" />
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="font-semibold text-sm">{opt.label}</p>
                                {opt.badge && <span className="badge bg-amber-100 text-amber-700">{opt.badge}</span>}
                              </div>
                              <p className="text-xs text-zinc-400 mt-0.5">{opt.desc}</p>
                            </div>
                            <span className={`text-sm font-bold ${opt.price === 0 ? "text-emerald-600" : ""}`}>
                              {opt.price === 0 ? "Free" : `$${opt.price.toFixed(2)}`}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button onClick={goToPayment} className="w-full bg-zinc-900 text-white rounded-[1rem] py-4 text-sm font-semibold hover:bg-zinc-700 transition-colors flex items-center justify-center gap-2">
                  Continue to Payment <ArrowRight strokeWidth={2} className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* PAYMENT STEP */}
            {step === "payment" && (
              <div className="fade-up">
                <button onClick={backToDelivery} className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 mb-8 transition-colors">
                  <ArrowLeft strokeWidth={2} className="w-4 h-4" /> Back to Delivery
                </button>

                <div className="bg-zinc-50 border border-zinc-100 rounded-[1.25rem] p-5 mb-8 flex items-center gap-4">
                  <Truck strokeWidth={1.5} className="w-5 h-5 text-amber-500 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-zinc-400 uppercase tracking-wide font-medium">Delivering to</p>
                    <p className="text-sm font-semibold text-zinc-900 truncate">{address}, {city || "City"}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-zinc-400 uppercase tracking-wide font-medium">{deliveryLabel}</p>
                  </div>
                </div>

                <h2 className="font-serif text-2xl font-bold mb-6">Payment</h2>

                <div className="flex flex-wrap gap-3 mb-6">
                  {[
                    { key: "card", icon: <CreditCard strokeWidth={1.5} className="w-5 h-5" />, label: "Credit Card" },
                    { key: "paypal", icon: null, label: "PayPal", labelClass: "text-sm font-bold text-blue-600" },
                    { key: "apple", icon: <Smartphone strokeWidth={1.5} className="w-4 h-4" />, label: "Apple Pay" },
                    { key: "klarna", icon: null, label: "Klarna", labelClass: "text-sm font-bold text-pink-600" },
                  ].map((pm) => (
                    <div key={pm.key} className={`pay-method ${payMethod === pm.key ? "active" : ""}`} onClick={() => setPayMethod(pm.key)} style={{ border: "1.5px solid var(--border)", borderRadius: "1rem", padding: "14px 18px", cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", gap: "12px", ...(payMethod === pm.key ? { borderColor: "var(--ink)", background: "#f5f2ee" } : {}) }}>
                      {pm.icon}
                      <span className={pm.labelClass || "text-sm font-medium"}>{pm.label}</span>
                    </div>
                  ))}
                </div>

                {payMethod === "card" ? (
                  <div>
                    {/* Visual Card */}
                    <div className="card-visual mb-6 select-none" style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #3a3530 100%)", borderRadius: "1.2rem", padding: "22px 24px", color: "white" }}>
                      <div className="flex justify-between items-start mb-8">
                        <div className="flex flex-col">
                          <span className="text-white/50 text-xs uppercase tracking-widest mb-1">Card Number</span>
                          <span className="text-white text-lg font-serif tracking-[0.15em]">
                            {cardNumber || "•••• •••• •••• ••••"}
                          </span>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-amber-500/80 flex items-center justify-center">
                          <CreditCard strokeWidth={1.5} className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <div className="flex justify-between items-end">
                        <div>
                          <span className="text-white/50 text-xs uppercase tracking-widest block mb-0.5">Cardholder</span>
                          <span className="text-white text-sm font-serif">{cardName.toUpperCase() || "YOUR NAME"}</span>
                        </div>
                        <div>
                          <span className="text-white/50 text-xs uppercase tracking-widest block mb-0.5">Expires</span>
                          <span className="text-white text-sm font-serif">{cardExp || "MM / YY"}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <div className="sm:col-span-2">
                        <label className="fl">Card Number</label>
                        <input className="fi" value={cardNumber} onChange={(e) => setCardNumber(formatCardNum(e.target.value))} placeholder="0000 0000 0000 0000" maxLength={19} />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="fl">Cardholder Name</label>
                        <input className="fi" value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="Jane Doe" />
                      </div>
                      <div>
                        <label className="fl">Expiry Date</label>
                        <input className="fi" value={cardExp} onChange={(e) => setCardExp(formatExp(e.target.value))} placeholder="MM / YY" maxLength={7} />
                      </div>
                      <div>
                        <label className="fl">CVV</label>
                        <input className="fi" value={cardCvv} onChange={(e) => setCardCvv(e.target.value)} placeholder="•••" maxLength={4} type="password" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-zinc-50 rounded-[1.25rem] p-8 text-center mb-8 border border-zinc-100">
                    <p className="text-zinc-500 text-sm">
                      {payMethod === "paypal" && "You will be redirected to PayPal to complete your payment securely."}
                      {payMethod === "apple" && "Use Touch ID or Face ID to pay with Apple Pay."}
                      {payMethod === "klarna" && "Pay in 4 interest-free installments with Klarna."}
                    </p>
                  </div>
                )}

                {/* Promo Code */}
                <div className="mb-8">
                  <h3 className="text-sm font-semibold mb-3">Promo Code</h3>
                  <div className="flex gap-3">
                    <input type="text" className="fi flex-1" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} placeholder="Enter promo code" />
                    <button onClick={applyPromo} className="flex-shrink-0 bg-zinc-900 text-white rounded-[0.875rem] px-6 py-3 text-sm font-semibold hover:bg-zinc-700 transition-colors">Apply</button>
                  </div>
                  {promoMsg && <p className={`text-xs mt-2 ${promoMsg.ok ? "text-emerald-600" : "text-red-500"}`}>{promoMsg.text}</p>}
                </div>

                <button onClick={placeOrder} className="w-full bg-amber-500 text-white rounded-[1rem] py-4 text-sm font-semibold hover:bg-amber-400 transition-colors flex items-center justify-center gap-2">
                  <Lock strokeWidth={2} className="w-4 h-4" /> Place Order Securely
                </button>
                <p className="text-center text-xs text-zinc-400 mt-3 flex items-center justify-center gap-1">
                  <ShieldCheck strokeWidth={1.5} className="w-3.5 h-3.5" />
                  256-bit SSL encryption · PCI DSS compliant
                </p>
              </div>
            )}

            {/* CONFIRMATION STEP */}
            {step === "confirm" && (
              <div className="fade-up text-center py-16">
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check strokeWidth={2.5} className="w-10 h-10 text-emerald-600" />
                </div>
                <h2 className="font-serif text-3xl font-bold mb-3">Order Placed! 🎉</h2>
                <p className="text-zinc-500 mb-2">Thank you for your order. A confirmation email has been sent to</p>
                <p className="font-semibold text-zinc-900 mb-8">{email || "you@email.com"}</p>
                <div className="bg-zinc-50 rounded-[1.5rem] p-6 text-left max-w-md mx-auto mb-8 border border-zinc-100">
                  <div className="flex justify-between text-sm mb-3">
                    <span className="text-zinc-500">Order number</span>
                    <span className="font-semibold">{orderNumber}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-3">
                    <span className="text-zinc-500">Delivery method</span>
                    <span className="font-semibold">{deliveryLabel}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Estimated arrival</span>
                    <span className="font-semibold">{deliveryETA}</span>
                  </div>
                </div>
                <Link href="/shop" className="bg-zinc-900 text-white rounded-full px-10 py-4 text-sm font-semibold hover:bg-zinc-700 transition-colors inline-block">
                  Continue Shopping
                </Link>
              </div>
            )}
          </div>

          {/* ORDER SUMMARY */}
          {step !== "confirm" && (
            <div className="fade-up-3">
              <div className="bg-white rounded-[2rem] border border-zinc-100 p-6 sticky top-24">
                <h2 className="font-serif text-xl font-bold mb-5">Order Summary</h2>
                <div className="flex flex-col gap-4 mb-5 max-h-64 overflow-y-auto pr-1">
                  {cart.length > 0 ? (
                    cart.map((item) => (
                      <div key={`${item.id}-${item.size}-${item.color}`} className="flex items-center gap-3">
                        <img src={item.img} className="w-14 object-cover rounded-xl flex-shrink-0" style={{ height: 68 }} alt={item.name} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold leading-tight truncate">{item.name}</p>
                          <p className="text-xs text-zinc-400">{item.color ? item.color + " · " : ""}{item.size} · Qty {item.qty}</p>
                        </div>
                        <span className="text-sm font-bold flex-shrink-0">${(item.price * item.qty).toFixed(2)}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-zinc-400 text-center py-4">No items in cart</p>
                  )}
                </div>
                <div className="border-t border-zinc-100 pt-4 flex flex-col gap-2.5">
                  <div className="flex justify-between text-sm text-zinc-500">
                    <span>Subtotal</span><span className="font-medium text-zinc-900">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-zinc-500">
                    <span>Shipping</span><span className="font-medium text-zinc-900">{deliveryPrice === 0 ? "Free" : `$${deliveryPrice.toFixed(2)}`}</span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-sm text-zinc-500">
                      <span>Discount</span><span className="font-medium text-emerald-600">−${promoDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm text-zinc-500">
                    <span>Tax (8%)</span><span className="font-medium text-zinc-900">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t border-zinc-100 pt-3 mt-1">
                    <span>Total</span><span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
