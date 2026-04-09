"use client";
import { useState, useEffect } from "react";
import { Star, Plus, Trash2, Save, X } from "lucide-react";
import { getAllTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } from "@/lib/supabase";

interface Testimonial {
  id?: string;
  client_name: string;
  business?: string;
  quote: string;
  rating: number;
  image_url?: string;
  is_featured: boolean;
  is_active: boolean;
}

function TestimonialForm({ initial, onSave, onCancel }: { initial?: Testimonial; onSave: (data: Testimonial) => void; onCancel: () => void }) {
  const [form, setForm] = useState<Testimonial>(initial || { client_name: "", business: "", quote: "", rating: 5, is_featured: false, is_active: true });
  const set = (k: string, v: any) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="bg-white/5 border border-white/15 rounded-xl p-5 space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <input placeholder="Client Name *" value={form.client_name} onChange={(e) => set("client_name", e.target.value)}
          className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold" />
        <input placeholder="Business / Company" value={form.business || ""} onChange={(e) => set("business", e.target.value)}
          className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold" />
      </div>
      <textarea placeholder="Testimonial quote *" rows={3} value={form.quote} onChange={(e) => set("quote", e.target.value)}
        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold resize-none" />
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-1">
          {[1,2,3,4,5].map((s) => (
            <button key={s} onClick={() => set("rating", s)}>
              <Star size={18} className={s <= form.rating ? "text-gold fill-gold" : "text-white/20"} />
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={form.is_featured} onChange={(e) => set("is_featured", e.target.checked)} className="accent-gold" />
          <span className="text-white/60 text-sm">Featured</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={form.is_active} onChange={(e) => set("is_active", e.target.checked)} className="accent-gold" />
          <span className="text-white/60 text-sm">Active</span>
        </label>
      </div>
      <div className="flex gap-2 pt-2">
        <button onClick={() => onSave(form)} disabled={!form.client_name || !form.quote}
          className="flex items-center gap-1.5 bg-gold text-navy font-semibold text-sm px-5 py-2 rounded-lg disabled:opacity-50">
          <Save size={13} /> Save
        </button>
        <button onClick={onCancel} className="flex items-center gap-1.5 bg-white/5 text-white/40 text-sm px-4 py-2 rounded-lg">
          <X size={13} /> Cancel
        </button>
      </div>
    </div>
  );
}

export default function TestimonialsAdminPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllTestimonials().then(({ data }) => { setTestimonials((data as Testimonial[]) || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  async function handleCreate(data: Testimonial) {
    const { data: created } = await createTestimonial(data);
    setTestimonials([data, ...testimonials]);
    setAdding(false);
  }

  async function handleUpdate(id: string, data: Testimonial) {
    await updateTestimonial(id, data);
    setTestimonials(testimonials.map((t) => t.id === id ? { ...t, ...data } : t));
    setEditingId(null);
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this testimonial?")) return;
    await deleteTestimonial(id);
    setTestimonials(testimonials.filter((t) => t.id !== id));
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl font-semibold text-white">Testimonials</h1>
          <p className="text-white/40 font-mono text-sm mt-1">{testimonials.length} total</p>
        </div>
        <button onClick={() => setAdding(true)}
          className="flex items-center gap-2 bg-gold hover:bg-gold-light text-navy font-semibold px-5 py-2.5 rounded-xl text-sm transition-all">
          <Plus size={15} /> Add Testimonial
        </button>
      </div>

      {adding && (
        <div className="mb-6">
          <TestimonialForm onSave={handleCreate} onCancel={() => setAdding(false)} />
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12"><div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin" /></div>
      ) : testimonials.length === 0 ? (
        <div className="bg-white/3 border border-white/8 rounded-2xl p-12 text-center">
          <Star size={36} className="text-white/20 mx-auto mb-3" />
          <p className="text-white/40">No testimonials yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {testimonials.map((t) => (
            <div key={t.id}>
              {editingId === t.id ? (
                <TestimonialForm initial={t} onSave={(data) => handleUpdate(t.id!, data)} onCancel={() => setEditingId(null)} />
              ) : (
                <div className="bg-white/3 border border-white/8 rounded-xl p-5 hover:border-white/15 transition-all">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-white text-sm">{t.client_name}</p>
                        {t.business && <span className="text-white/30 text-xs">• {t.business}</span>}
                        {t.is_featured && <span className="bg-gold/10 text-gold text-xs font-mono px-2 py-0.5 rounded-full">Featured</span>}
                        {!t.is_active && <span className="bg-white/5 text-white/30 text-xs font-mono px-2 py-0.5 rounded-full">Hidden</span>}
                      </div>
                      <div className="flex gap-0.5 mb-2">
                        {Array.from({ length: t.rating || 5 }).map((_, i) => <Star key={i} size={12} className="text-gold fill-gold" />)}
                      </div>
                      <p className="text-white/50 text-sm italic">"{t.quote}"</p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button onClick={() => setEditingId(t.id!)} className="bg-white/5 hover:bg-white/10 text-white/40 text-xs px-3 py-1.5 rounded-lg font-mono transition-all">Edit</button>
                      <button onClick={() => handleDelete(t.id!)} className="bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs px-2 py-1.5 rounded-lg transition-all">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
