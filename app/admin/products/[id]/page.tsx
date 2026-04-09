"use client";
import { useState, useEffect, useRef, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Trash2, Plus, X, Upload, Loader2 } from "lucide-react";
import { createProduct, updateProduct, deleteProduct, getProductById } from "@/lib/supabase";

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function ProductEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const isNew = id === "new";

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Always-current ref so handleSave never captures stale form state
  const formRef = useRef<typeof form | null>(null);

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [features, setFeatures] = useState<string[]>([""]);

  const [form, setForm] = useState({
    title: "",
    slug: "",
    description: "",
    long_description: "",
    price: "",
    currency: "TZS",
    type: "book",
    cover_image: "",
    file_url: "",
    external_url: "",
    whatsapp_order: true,
    is_published: false,
    is_featured: false,
  });

  // Keep formRef in sync so handleSave always reads the latest cover_image
  useEffect(() => {
    formRef.current = form;
  }, [form]);

  const set = (k: string, v: any) =>
    setForm((f) => ({ ...f, [k]: v }));

  // ─── Load existing product ────────────────────────────────────────────────
  useEffect(() => {
    if (!isNew) {
      const loadProduct = async () => {
        setLoading(true);
        try {
          const data = await getProductById(id);
          if (data) {
            setForm({
              title: data.title || "",
              slug: data.slug || "",
              description: data.description || "",
              long_description: data.long_description || "",
              price: data.price?.toString() || "",
              currency: data.currency || "TZS",
              type: data.type || "book",
              cover_image: data.cover_image || "",
              file_url: data.file_url || "",
              external_url: data.external_url || "",
              whatsapp_order: data.whatsapp_order ?? true,
              is_published: data.is_published ?? false,
              is_featured: data.is_featured ?? false,
            });
            if (data.features) setFeatures(data.features);
          }
        } catch (error) {
          console.error("Error fetching product:", error);
        } finally {
          setLoading(false);
        }
      };
      loadProduct();
    }
  }, [isNew, id]);

  // ─── Cloudinary upload ────────────────────────────────────────────────────
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show local preview immediately
    const localUrl = URL.createObjectURL(file);
    setImagePreview(localUrl);
    setUploadError(null);
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append(
      "upload_preset",
      process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET!
    );
    // NOTE: folder is configured inside the upload preset on Cloudinary dashboard.
    // Passing it here via FormData is ignored by unsigned presets.

    try {
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: "POST", body: formData }
      );

      const data = await res.json();
      console.log("Cloudinary response:", data); // helpful for debugging

      if (data.error) {
        console.error("Cloudinary error:", data.error);
        setUploadError(`Upload failed: ${data.error.message}`);
        setImagePreview(null);
        return;
      }

      if (data.secure_url) {
        // Use the `set` helper so the state update merges cleanly
        set("cover_image", data.secure_url);
        setImagePreview(null); // clear temp preview; real URL is now in form
      } else {
        setUploadError("Upload succeeded but no URL was returned.");
        setImagePreview(null);
      }
    } catch (error) {
      console.error("Upload exception:", error);
      setUploadError("Network error during upload. Check console.");
      setImagePreview(null);
    } finally {
      setUploading(false);
      // Reset the input so the same file can be re-selected if needed
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  // ─── Save ─────────────────────────────────────────────────────────────────
  async function handleSave() {
    if (uploading) {
      alert("Please wait for the image to finish uploading.");
      return;
    }

    setLoading(true);

    // Read from formRef.current so we always get the latest cover_image,
    // even if React hasn't re-rendered since the upload finished.
    const currentForm = formRef.current ?? form;

    const payload = {
      ...currentForm,
      price: parseInt(currentForm.price) || 0,
      features: features.filter(Boolean),
      slug: currentForm.slug || slugify(currentForm.title),
    };

    try {
      if (isNew) {
        await createProduct(payload);
      } else {
        await updateProduct(id, payload);
      }
      setSaved(true);
      setTimeout(() => router.push("/admin/products"), 1000);
    } catch (err) {
      console.error("Save error:", err);
      setLoading(false);
    }
  }

  // ─── Delete ───────────────────────────────────────────────────────────────
  async function handleDelete() {
    if (!confirm("Delete this product?")) return;
    await deleteProduct(id);
    router.push("/admin/products");
  }

  // ─── Feature helpers ──────────────────────────────────────────────────────
  const updateFeature = (i: number, v: string) =>
    setFeatures(features.map((f, idx) => (idx === i ? v : f)));
  const removeFeature = (i: number) =>
    setFeatures(features.filter((_, idx) => idx !== i));
  const addFeature = () => setFeatures([...features, ""]);

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="p-8 max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/products"
            className="text-white/30 hover:text-white transition-colors"
          >
            <ArrowLeft size={18} />
          </Link>
          <h1 className="font-display text-3xl font-semibold text-white">
            {isNew ? "New Product" : "Edit Product"}
          </h1>
        </div>

        <div className="flex gap-2">
          {!isNew && (
            <button
              onClick={handleDelete}
              className="flex items-center gap-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm px-4 py-2 rounded-xl transition-all"
            >
              <Trash2 size={14} /> Delete
            </button>
          )}
          <button
            onClick={handleSave}
            disabled={loading || uploading}
            className="flex items-center gap-1.5 bg-gold hover:bg-gold-light text-navy font-semibold text-sm px-5 py-2 rounded-xl transition-all disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={14} />
            ) : (
              <Save size={14} />
            )}
            {loading ? "Saving..." : saved ? "Saved!" : "Save Product"}
          </button>
        </div>
      </div>

      {/* Loading skeleton */}
      {loading && !isNew ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="animate-spin text-gold" size={32} />
        </div>
      ) : (
        <div className="space-y-5">
          {/* Status toggles */}
          <div className="bg-white/3 border border-white/8 rounded-xl p-4 flex flex-wrap gap-4">
            {(
              [
                ["is_published", "Published"],
                ["is_featured", "Featured"],
                ["whatsapp_order", "WhatsApp Orders"],
              ] as [keyof typeof form, string][]
            ).map(([k, label]) => (
              <label key={k} className="flex items-center gap-2 cursor-pointer">
                <div
                  onClick={() => set(k, !form[k])}
                  className={`w-10 h-5 rounded-full transition-colors relative ${
                    form[k] ? "bg-gold" : "bg-white/10"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                      form[k] ? "left-5" : "left-0.5"
                    }`}
                  />
                </div>
                <span className="text-white/60 text-sm">{label}</span>
              </label>
            ))}
          </div>

          {/* Title & slug */}
          <div className="bg-white/3 border border-white/8 rounded-xl p-5 space-y-3">
            <input
              type="text"
              placeholder="Product title"
              value={form.title}
              onChange={(e) => {
                set("title", e.target.value);
                if (isNew) set("slug", slugify(e.target.value));
              }}
              className="w-full bg-transparent border-b border-white/10 py-2 text-white text-lg focus:outline-none focus:border-gold"
            />
            <div className="flex gap-2 items-center">
              <span className="text-white/20 text-xs font-mono">/store/</span>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => set("slug", e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-white/60 text-xs font-mono focus:outline-none"
              />
            </div>
          </div>

          {/* Pricing & Type */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white/3 border border-white/8 rounded-xl p-5">
              <label className="text-white/40 text-xs font-mono uppercase block mb-2">
                Type
              </label>
              <select
                value={form.type}
                onChange={(e) => set("type", e.target.value)}
                className="w-full bg-transparent text-white focus:outline-none"
              >
                <option value="book" className="bg-navy">
                  Book
                </option>
                <option value="course" className="bg-navy">
                  Course
                </option>
                <option value="digital" className="bg-navy">
                  Digital Product
                </option>
              </select>
            </div>
            <div className="bg-white/3 border border-white/8 rounded-xl p-5">
              <label className="text-white/40 text-xs font-mono uppercase block mb-2">
                Price (TZS)
              </label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => set("price", e.target.value)}
                className="w-full bg-transparent text-white focus:outline-none"
              />
            </div>
          </div>

          {/* Descriptions */}
          <div className="bg-white/3 border border-white/8 rounded-xl p-5 space-y-4">
            <div>
              <label className="text-white/40 text-xs font-mono uppercase block mb-2">
                Short Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
                className="w-full bg-transparent text-white text-sm focus:outline-none min-h-[60px]"
              />
            </div>
            <div className="border-t border-white/5 pt-4">
              <label className="text-white/40 text-xs font-mono uppercase block mb-2">
                Full Description
              </label>
              <textarea
                value={form.long_description}
                onChange={(e) => set("long_description", e.target.value)}
                className="w-full bg-transparent text-white text-sm focus:outline-none min-h-[120px]"
              />
            </div>
          </div>

          {/* Features */}
          <div className="bg-white/3 border border-white/8 rounded-xl p-5">
            <div className="flex justify-between mb-4">
              <label className="text-white/40 text-xs font-mono uppercase">
                Features
              </label>
              <button
                onClick={addFeature}
                className="text-gold text-xs flex items-center gap-1"
              >
                <Plus size={14} /> Add
              </button>
            </div>
            <div className="space-y-2">
              {features.map((f, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    value={f}
                    onChange={(e) => updateFeature(i, e.target.value)}
                    className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none"
                  />
                  <button
                    onClick={() => removeFeature(i)}
                    className="text-red-400"
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Media & Links */}
          <div className="bg-white/3 border border-white/8 rounded-xl p-5 space-y-3">
            <label className="text-white/40 text-xs font-mono uppercase">
              Media &amp; Links
            </label>

            {/* Upload error */}
            {uploadError && (
              <p className="text-red-400 text-xs bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                {uploadError}
              </p>
            )}

            {/* Image preview — shows local blob while uploading, then the real URL */}
            {(imagePreview || form.cover_image) && (
              <div className="relative w-32 h-44 bg-white/5 rounded-lg border border-white/10 overflow-hidden flex items-center justify-center mb-2">
                <img
                  src={imagePreview || form.cover_image}
                  alt="Cover preview"
                  className={`w-full h-full object-cover transition-opacity ${
                    uploading ? "opacity-30" : "opacity-100"
                  }`}
                />
                {uploading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                    <Loader2 className="animate-spin text-gold" size={24} />
                    <span className="text-white/60 text-[10px]">Uploading…</span>
                  </div>
                )}
                {/* Clear button */}
                {!uploading && (
                  <button
                    onClick={() => {
                      set("cover_image", "");
                      setImagePreview(null);
                    }}
                    className="absolute top-1 right-1 bg-black/60 rounded-full p-0.5 text-white/70 hover:text-white"
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            )}

            {/* Cover image URL + upload button */}
            <div className="flex gap-2">
              <input
                type="url"
                placeholder="Cover Image URL"
                value={form.cover_image}
                onChange={(e) => set("cover_image", e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white/60 text-xs font-mono focus:outline-none"
              />
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="bg-white/10 hover:bg-white/15 disabled:opacity-50 text-white px-4 rounded-lg flex items-center gap-2 text-xs transition-colors"
              >
                {uploading ? (
                  <Loader2 className="animate-spin" size={14} />
                ) : (
                  <Upload size={14} />
                )}
                {uploading ? "Uploading" : "Upload"}
              </button>
            </div>

            <input
              type="url"
              placeholder="File URL"
              value={form.file_url}
              onChange={(e) => set("file_url", e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white/60 text-xs font-mono focus:outline-none"
            />
            <input
              type="url"
              placeholder="External URL"
              value={form.external_url}
              onChange={(e) => set("external_url", e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white/60 text-xs font-mono focus:outline-none"
            />
          </div>
        </div>
      )}
    </div>
  );
}
