"use client";
import { useState, useEffect, use } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle,
  MessageCircle,
  X,
  ArrowRight,
  ShieldCheck,
  Clock,
  Star,
  Zap,
} from "lucide-react";
import { createProductOrder, getProductBySlug } from "@/lib/supabase";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  long_description?: string;
  price: number;
  currency: string;
  type: string;
  cover_image?: string;
  features?: string[];
  whatsapp_order?: boolean;
  is_published?: boolean;
}

// ─── Purchase Modal ───────────────────────────────────────────────────────────
function PurchaseModal({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    buyer_name: "",
    buyer_email: "",
    buyer_phone: "",
  });

  async function handleOrder() {
    setLoading(true);
    try {
      await createProductOrder({
        product_id: product.id,
        product_title: product.title,
        ...form,
        amount: product.price,
        payment_method: "whatsapp",
      });

      if (product.whatsapp_order !== false) {
        const msg = encodeURIComponent(
          `Hello! I'd like to purchase *${product.title}* (${product.currency} ${product.price.toLocaleString()}).\n\nMy details:\nName: ${form.buyer_name}\nEmail: ${form.buyer_email}\nPhone: ${form.buyer_phone}`
        );
        window.open(`https://wa.me/255712345678?text=${msg}`, "_blank");
      }

      setStep("success");
    } catch (err) {
      console.error("Order error:", err);
    } finally {
      setLoading(false);
    }
  }

  const isValid = form.buyer_name.trim() && form.buyer_email.trim();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(5,10,24,0.85)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #0f1729 0%, #0a1020 100%)",
          border: "1px solid rgba(212,175,55,0.25)",
          boxShadow:
            "0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,175,55,0.08)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Gold top accent */}
        <div
          style={{
            height: 3,
            background:
              "linear-gradient(90deg, transparent, #D4AF37, transparent)",
          }}
        />

        <div className="p-8">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-8 h-8 rounded-full flex items-center justify-center transition-all"
            style={{
              background: "rgba(255,255,255,0.06)",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            <X size={15} />
          </button>

          {step === "form" ? (
            <>
              <div className="mb-6">
                <p
                  className="text-xs font-mono uppercase tracking-widest mb-2"
                  style={{ color: "#D4AF37" }}
                >
                  Complete Your Order
                </p>
                <h3
                  className="text-2xl font-semibold leading-snug mb-2"
                  style={{
                    color: "#fff",
                    fontFamily: "'Cormorant Garamond', serif",
                  }}
                >
                  {product.title}
                </h3>
                <p className="text-3xl font-bold font-mono" style={{ color: "#D4AF37" }}>
                  {product.currency}{" "}
                  <span style={{ color: "#fff" }}>
                    {product.price.toLocaleString()}
                  </span>
                </p>
              </div>

              <div className="space-y-3 mb-6">
                {(
                  [
                    ["buyer_name", "Full Name", "text", "e.g. Amina Hassan"],
                    ["buyer_email", "Email Address", "email", "your@email.com"],
                    ["buyer_phone", "WhatsApp Number", "tel", "+255 7XX XXX XXX"],
                  ] as [keyof typeof form, string, string, string][]
                ).map(([k, label, type, placeholder]) => (
                  <div key={k}>
                    <label
                      className="block text-xs font-mono uppercase tracking-wider mb-1.5"
                      style={{ color: "rgba(255,255,255,0.35)" }}
                    >
                      {label}
                    </label>
                    <input
                      type={type}
                      placeholder={placeholder}
                      value={form[k]}
                      onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                      className="w-full rounded-xl px-4 py-3 text-sm transition-all focus:outline-none"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: "#fff",
                      }}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "rgba(212,175,55,0.6)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "rgba(255,255,255,0.1)")
                      }
                    />
                  </div>
                ))}
              </div>

              <button
                onClick={handleOrder}
                disabled={loading || !isValid}
                className="w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2.5 transition-all"
                style={{
                  background:
                    loading || !isValid
                      ? "rgba(21,128,61,0.4)"
                      : "linear-gradient(135deg, #16a34a, #15803d)",
                  color: "#fff",
                  boxShadow:
                    !loading && isValid
                      ? "0 8px 30px rgba(22,163,74,0.35)"
                      : "none",
                  cursor: loading || !isValid ? "not-allowed" : "pointer",
                }}
              >
                <MessageCircle size={17} fill="white" />
                {loading ? "Processing…" : "Order via WhatsApp"}
              </button>

              <p
                className="text-center text-xs mt-4"
                style={{ color: "rgba(255,255,255,0.25)" }}
              >
                You'll be redirected to WhatsApp to complete payment
              </p>

              <div
                className="flex justify-center gap-6 mt-5 pt-5"
                style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
              >
                {[
                  [ShieldCheck, "Secure"],
                  [Clock, "1hr Delivery"],
                  [Star, "Trusted"],
                ].map(([Icon, text]: any) => (
                  <div key={text} className="flex flex-col items-center gap-1">
                    <Icon size={14} style={{ color: "#D4AF37" }} />
                    <span
                      className="text-[10px] font-mono"
                      style={{ color: "rgba(255,255,255,0.3)" }}
                    >
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-6">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5"
                style={{
                  background: "rgba(22,163,74,0.15)",
                  border: "1px solid rgba(22,163,74,0.3)",
                }}
              >
                <CheckCircle size={40} style={{ color: "#16a34a" }} />
              </div>
              <h3
                className="text-3xl font-semibold mb-2"
                style={{
                  color: "#fff",
                  fontFamily: "'Cormorant Garamond', serif",
                }}
              >
                Order Placed!
              </h3>
              <p
                className="text-sm mb-8"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                Your WhatsApp order has been sent. Complete payment via M-Pesa
                or bank transfer as instructed in the chat.
              </p>
              <button
                onClick={onClose}
                className="px-8 py-3 rounded-full text-sm font-semibold"
                style={{ background: "#D4AF37", color: "#050A18" }}
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────
function ProductSkeleton() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen" style={{ background: "#050A18" }}>
        <div className="max-w-6xl mx-auto px-6 pt-36 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-5">
              <div
                className="h-4 w-24 rounded-full animate-pulse"
                style={{ background: "rgba(212,175,55,0.15)" }}
              />
              <div
                className="h-14 w-4/5 rounded-xl animate-pulse"
                style={{ background: "rgba(255,255,255,0.06)" }}
              />
              <div
                className="h-14 w-3/5 rounded-xl animate-pulse"
                style={{ background: "rgba(255,255,255,0.06)" }}
              />
              <div
                className="h-5 w-full rounded-lg animate-pulse"
                style={{ background: "rgba(255,255,255,0.04)" }}
              />
              <div
                className="h-5 w-4/5 rounded-lg animate-pulse"
                style={{ background: "rgba(255,255,255,0.04)" }}
              />
              <div
                className="h-16 w-40 rounded-xl animate-pulse mt-4"
                style={{ background: "rgba(212,175,55,0.1)" }}
              />
              <div
                className="h-14 w-56 rounded-2xl animate-pulse"
                style={{ background: "rgba(22,163,74,0.1)" }}
              />
            </div>
            <div
              className="rounded-3xl p-8 space-y-4 animate-pulse"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="h-4 rounded-lg"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    width: `${70 + i * 6}%`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const TYPE_LABEL: Record<string, string> = {
  book: "E-Book",
  course: "Online Course",
  template: "Template Pack",
  bundle: "Bundle",
  digital: "Digital Product",
};

const TYPE_ICON: Record<string, string> = {
  book: "📖",
  course: "🎓",
  template: "📐",
  bundle: "📦",
  digital: "⚡",
};

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductBySlug(slug);
        setProduct(data || null);
      } catch (error) {
        console.error("Error fetching product:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  if (loading) return <ProductSkeleton />;

  if (!product)
    return (
      <>
        <Navbar />
        <div
          className="min-h-screen flex flex-col items-center justify-center text-center px-6"
          style={{ background: "#050A18" }}
        >
          <p className="text-7xl mb-6">🔍</p>
          <h1
            className="text-5xl font-semibold mb-3"
            style={{
              color: "#fff",
              fontFamily: "'Cormorant Garamond', serif",
            }}
          >
            Product Not Found
          </h1>
          <p className="text-base mb-8" style={{ color: "rgba(255,255,255,0.4)" }}>
            This product doesn't exist or has been removed.
          </p>
          <Link
            href="/store"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold"
            style={{ background: "#D4AF37", color: "#050A18" }}
          >
            <ArrowLeft size={14} /> Back to Store
          </Link>
        </div>
        <Footer />
      </>
    );

  return (
    <>
      <Navbar />

      <main style={{ background: "#050A18" }}>
        {/* ── Hero ── */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          {/* Background glows */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 60% 0%, rgba(212,175,55,0.07) 0%, transparent 70%)," +
                "radial-gradient(ellipse 40% 40% at 10% 90%, rgba(22,163,74,0.05) 0%, transparent 60%)",
            }}
          />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(212,175,55,0.03) 1px, transparent 1px)," +
                "linear-gradient(90deg, rgba(212,175,55,0.03) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />

          <div className="relative max-w-6xl mx-auto px-6">
            <Link
              href="/store"
              className="inline-flex items-center gap-2 text-sm mb-12 transition-colors group"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              <ArrowLeft
                size={14}
                className="transition-transform group-hover:-translate-x-1"
              />
              <span className="group-hover:text-white transition-colors">
                Back to Store
              </span>
            </Link>

            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Left */}
              <div>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest mb-5"
                  style={{
                    background: "rgba(212,175,55,0.1)",
                    border: "1px solid rgba(212,175,55,0.25)",
                    color: "#D4AF37",
                  }}
                >
                  {TYPE_ICON[product.type]}{" "}
                  {TYPE_LABEL[product.type] || "Digital Product"}
                </span>

                <h1
                  className="text-5xl lg:text-6xl font-semibold leading-none mb-5"
                  style={{
                    color: "#fff",
                    fontFamily: "'Cormorant Garamond', serif",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {product.title}
                </h1>

                <p
                  className="text-lg leading-relaxed mb-8"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                >
                  {product.description}
                </p>

                {/* Price */}
                <div className="flex items-end gap-2 mb-1">
                  <span
                    className="text-lg font-mono font-semibold"
                    style={{ color: "#D4AF37" }}
                  >
                    {product.currency}
                  </span>
                  <span
                    className="text-6xl font-bold font-mono leading-none"
                    style={{ color: "#fff" }}
                  >
                    {product.price.toLocaleString()}
                  </span>
                </div>
                <p
                  className="text-xs font-mono mb-8"
                  style={{ color: "rgba(255,255,255,0.2)" }}
                >
                  One-time payment · Instant access
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setShowModal(true)}
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl font-bold text-sm transition-all hover:-translate-y-0.5"
                    style={{
                      background: "linear-gradient(135deg, #16a34a, #15803d)",
                      color: "#fff",
                      boxShadow: "0 12px 40px rgba(22,163,74,0.3)",
                    }}
                  >
                    <MessageCircle size={18} fill="white" />
                    Buy via WhatsApp
                  </button>
                  <a
                    href="https://wa.me/255712345678"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-sm font-semibold transition-all hover:border-white/20"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.09)",
                      color: "rgba(255,255,255,0.55)",
                    }}
                  >
                    Ask a question
                  </a>
                </div>

                <p
                  className="text-xs mt-4"
                  style={{ color: "rgba(255,255,255,0.2)" }}
                >
                  Pay via M-Pesa or bank transfer · Delivered within 1 hour
                </p>

                {/* Trust row */}
                <div
                  className="flex flex-wrap gap-5 mt-8 pt-8"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
                >
                  {[
                    [ShieldCheck, "Secure Payment"],
                    [Clock, "1hr Delivery"],
                    [Zap, "Instant Access"],
                    [Star, "100% Trusted"],
                  ].map(([Icon, text]: any) => (
                    <div key={text} className="flex items-center gap-2">
                      <Icon size={13} style={{ color: "#D4AF37" }} />
                      <span
                        className="text-xs font-mono"
                        style={{ color: "rgba(255,255,255,0.35)" }}
                      >
                        {text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right card */}
              <div
                className="rounded-3xl overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  boxShadow: "0 24px 64px rgba(0,0,0,0.35)",
                }}
              >
                {product.cover_image && (
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={product.cover_image}
                      alt={product.title}
                      className="w-full h-full object-cover"
                      style={{ filter: "brightness(0.8)" }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to bottom, transparent 40%, rgba(5,10,24,0.97) 100%)",
                      }}
                    />
                  </div>
                )}

                <div className="p-7">
                  {product.features && product.features.length > 0 && (
                    <>
                      <p
                        className="text-xs font-mono uppercase tracking-widest mb-4"
                        style={{ color: "#D4AF37" }}
                      >
                        What's Included
                      </p>
                      <ul className="space-y-3 mb-6">
                        {product.features.map((f, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <div
                              className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                              style={{ background: "rgba(212,175,55,0.12)" }}
                            >
                              <CheckCircle size={11} style={{ color: "#D4AF37" }} />
                            </div>
                            <span
                              className="text-sm leading-snug"
                              style={{ color: "rgba(255,255,255,0.6)" }}
                            >
                              {f}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {product.long_description && (
                    <div
                      className="pt-5"
                      style={{
                        borderTop: product.features?.length
                          ? "1px solid rgba(255,255,255,0.07)"
                          : "none",
                      }}
                    >
                      <p
                        className="text-xs font-mono uppercase tracking-widest mb-3"
                        style={{ color: "rgba(255,255,255,0.25)" }}
                      >
                        About This Product
                      </p>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "rgba(255,255,255,0.4)" }}
                      >
                        {product.long_description}
                      </p>
                    </div>
                  )}

                  {/* Buy again inside card on mobile */}
                  <button
                    onClick={() => setShowModal(true)}
                    className="w-full mt-6 py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all lg:hidden"
                    style={{
                      background: "linear-gradient(135deg, #16a34a, #15803d)",
                      color: "#fff",
                    }}
                  >
                    <MessageCircle size={15} fill="white" />
                    Buy via WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Bottom CTA ── */}
        <section
          className="py-20 relative overflow-hidden"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.05)",
            background: "rgba(255,255,255,0.012)",
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 50% 80% at 50% 50%, rgba(212,175,55,0.04) 0%, transparent 70%)",
            }}
          />
          <div className="relative max-w-xl mx-auto px-6 text-center">
            <p
              className="text-xs font-mono uppercase tracking-widest mb-3"
              style={{ color: "#D4AF37" }}
            >
              Not ready yet?
            </p>
            <h2
              className="text-4xl font-semibold mb-4"
              style={{
                color: "#fff",
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              Talk to Us First
            </h2>
            <p
              className="text-sm leading-relaxed mb-8"
              style={{ color: "rgba(255,255,255,0.38)" }}
            >
              Questions about this product? WhatsApp us and we'll help you
              decide if it's the right fit for you.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://wa.me/255712345678"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold transition-all hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg, #16a34a, #15803d)",
                  color: "#fff",
                  boxShadow: "0 8px 24px rgba(22,163,74,0.25)",
                }}
              >
                <MessageCircle size={15} fill="white" />
                Ask on WhatsApp
              </a>
              <Link
                href="/store"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold transition-all"
                style={{
                  border: "1px solid rgba(212,175,55,0.2)",
                  color: "rgba(212,175,55,0.65)",
                }}
              >
                Browse All Products
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {showModal && (
        <PurchaseModal
          product={product}
          onClose={() => setShowModal(false)}
        />
      )}

      <Footer />
      <WhatsAppButton />
    </>
  );
}