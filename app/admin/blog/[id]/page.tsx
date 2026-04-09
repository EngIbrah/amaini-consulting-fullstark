"use client";
import { useState, useRef, use, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Eye, EyeOff, Bold, Heading2, List, Quote, Upload, Loader2 } from "lucide-react";
import { savePostAction } from "@/app/actions/blog";
import { supabaseAdmin } from "@/lib/supabase";

function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function BlogEditorPage({ params: paramsPromise }: { params: Promise<{ id: string }> }) {
  const params = use(paramsPromise);
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isNew = params.id === "new";

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!isNew); // Track initial data load
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(false);

  const [form, setForm] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    cover_image: "",
    category: "Business Growth",
    read_time: 5,
    is_published: false,
  });

  // 1. Fetch data if editing
  useEffect(() => {
    if (!isNew) {
      async function fetchPost() {
  try {
    // 1. Log to see if the ID is actually reaching the function
    console.log("Fetching post with ID:", params.id);

    const { data, error } = await supabaseAdmin
      .from("blog_posts")
      .select("*")
      .eq("id", params.id)
      .single();

    if (error) {
      // 2. Log the specific Supabase error fields
      console.error("Supabase error details:", {
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint
      });
      throw error;
    }

    if (data) {
      setForm({
        title: data.title || "",
        slug: data.slug || "",
        excerpt: data.excerpt || "",
        content: data.content || "",
        cover_image: data.cover_image || "",
        category: data.category || "Business Growth",
        read_time: data.read_time || 5,
        is_published: data.is_published || false,
      });
    }
  } catch (err: any) {
    // 3. This will now show more than just "{}"
    console.error("Full Catch Error:", err);
    alert(`Could not load post data: ${err.message || "Unknown Error"}`);
  } finally {
    setFetching(false);
  }
}
      fetchPost();
    }
  }, [params.id, isNew]);

  const set = (k: string, v: any) => {
    setForm((prev) => ({ ...prev, [k]: v }));
  };

  // 2. Cloudinary Upload
  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", uploadPreset!);

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.secure_url) set("cover_image", data.secure_url);
    } catch (error) {
      alert("Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  // 3. Save Function
  async function handleSave(publish: boolean) {
    setLoading(true);
    const payload = { ...form, is_published: publish, slug: form.slug || slugify(form.title) };
    const result = await savePostAction(params.id, isNew, payload);

    if (result.success) {
      router.push("/admin/blog");
      router.refresh();
    } else {
      alert("Error: " + result.error);
    }
    setLoading(false);
  }

  // 4. Markdown Utils
  function insertMarkdown(before: string, after = "") {
    const ta = document.getElementById("content-editor") as HTMLTextAreaElement;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = form.content.substring(start, end);
    const newContent = form.content.substring(0, start) + before + selected + after + form.content.substring(end);
    set("content", newContent);
    setTimeout(() => { ta.focus(); ta.setSelectionRange(start + before.length, end + before.length); }, 0);
  }

  function renderPreview(content: string) {
    return content.split(/\n\n+/).map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      if (trimmed.startsWith("## ")) return `<h2 class="text-2xl font-bold mt-6 mb-3 text-white">${trimmed.slice(3)}</h2>`;
      if (trimmed.startsWith("### ")) return `<h3 class="text-xl font-bold mt-4 mb-2 text-white">${trimmed.slice(4)}</h3>`;
      if (trimmed.startsWith("> ")) return `<blockquote class="border-l-4 border-amber-500 pl-4 italic my-4 text-white/70">${trimmed.slice(2)}</blockquote>`;
      if (trimmed.startsWith("- ") || trimmed.startsWith("[ ]")) {
        const items = trimmed.split("\n").map(l => {
          if (l.startsWith("[ ]")) return `<li class="flex items-start gap-2 mb-1"><span class="mt-1 w-4 h-4 border border-white/30 rounded flex-shrink-0"></span><span>${l.slice(3).trim()}</span></li>`;
          return `<li class="list-disc ml-5 mb-1">${l.slice(2)}</li>`;
        }).join("");
        return `<ul class="my-4 space-y-1">${items}</ul>`;
      }
      return `<p class="mb-4 leading-relaxed text-white/80">${trimmed.replace(/\*\*(.*?)\*\*/g, "<strong class='text-amber-500'>$1</strong>").replace(/\*(.*?)\*/g, "<em>$1</em>").replace(/\n/g, "<br />")}</p>`;
    }).join("");
  }

  // Show loading screen while fetching existing post
  if (fetching) {
    return (
      <div className="flex h-screen items-center justify-center bg-black">
        <Loader2 className="animate-spin text-amber-500" size={40} />
      </div>
    );
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-3">
          <Link href="/admin/blog" className="text-white/30 hover:text-white"><ArrowLeft size={20} /></Link>
          <h1 className="font-display text-3xl font-semibold text-white">{isNew ? "New Post" : "Edit Post"}</h1>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setPreview(!preview)} className="bg-white/5 text-white/70 px-4 py-2 rounded-xl border border-white/10 flex items-center gap-2">
            {preview ? <EyeOff size={16} /> : <Eye size={16} />} {preview ? "Edit" : "Preview"}
          </button>
          <button onClick={() => handleSave(false)} disabled={loading} className="bg-white/10 text-white px-4 py-2 rounded-xl disabled:opacity-50">
            {loading ? "..." : "Save Draft"}
          </button>
          <button onClick={() => handleSave(true)} disabled={loading} className="bg-amber-500 text-black font-bold px-6 py-2 rounded-xl">
            Publish
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <input type="text" placeholder="Post Title" value={form.title}
            onChange={(e) => { set("title", e.target.value); set("slug", slugify(e.target.value)); }}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white text-3xl focus:outline-none focus:border-amber-500/50" />
          
          <div className="bg-white/3 border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex gap-1 p-2 border-b border-white/5 bg-white/2">
              {[ [Bold, "**", "**"], [Heading2, "## ", ""], [List, "- ", ""], [Quote, "> ", ""] ].map(([Icon, b, a]: any) => (
                <button key={b} onClick={() => insertMarkdown(b, a)} className="p-2 text-white/40 hover:text-white"><Icon size={18} /></button>
              ))}
            </div>
            {preview ? (
              <div className="prose prose-invert p-8 min-h-[500px] max-w-none" dangerouslySetInnerHTML={{ __html: renderPreview(form.content) }} />
            ) : (
              <textarea id="content-editor" value={form.content} onChange={(e) => set("content", e.target.value)}
                placeholder="Content..." className="w-full bg-transparent p-8 text-white/80 text-lg min-h-[500px] focus:outline-none" />
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white/3 border border-white/10 rounded-2xl p-6 text-center">
            {form.cover_image ? (
              <img src={form.cover_image} className="rounded-xl aspect-video object-cover mb-4" />
            ) : (
              <button onClick={() => fileInputRef.current?.click()} className="w-full aspect-video border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center text-white/20">
                {uploading ? <Loader2 className="animate-spin" /> : <Upload size={24} />}
                <span>Upload Cover</span>
              </button>
            )}
            <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
            {form.cover_image && <button onClick={() => set("cover_image", "")} className="text-xs text-red-400">Remove Image</button>}
          </div>

          <div className="bg-white/3 border border-white/10 rounded-2xl p-6 space-y-4">
            <select value={form.category} onChange={(e) => set("category", e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white">
              <option value="Business Growth">Business Growth</option>
              <option value="Leadership">Leadership</option>
              <option value="Marketing">Marketing</option>
            </select>
            <input type="number" value={isNaN(form.read_time) ? "" : form.read_time} onChange={(e) => set("read_time", parseInt(e.target.value) || 0)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white" placeholder="Read time" />
            <textarea rows={3} value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white" placeholder="Excerpt..." />
          </div>
        </div>
      </div>
    </div>
  );
}