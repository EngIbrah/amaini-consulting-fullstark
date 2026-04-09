"use client";

import { useState, useEffect } from "react";
import { BarChart3, Plus, Trash2, Save, X } from "lucide-react";
// Ensure these functions use the 'supabase' client for browser actions
import { getAllCaseStudies, createCaseStudy, updateCaseStudy, deleteCaseStudy } from "@/lib/supabase";

interface CaseStudy {
  id?: string;
  client_name: string;
  industry?: string;
  challenge?: string;
  solution?: string;
  result_revenue?: string;
  result_growth?: string;
  result_time?: string;
  quote?: string;
  is_featured: boolean;
}

function CaseForm({ initial, onSave, onCancel }: { initial?: CaseStudy; onSave: (data: CaseStudy) => void; onCancel: () => void }) {
  const [form, setForm] = useState<CaseStudy>(initial || { 
    client_name: "", 
    industry: "", 
    challenge: "", 
    solution: "", 
    result_revenue: "", 
    result_growth: "", 
    result_time: "", 
    quote: "", 
    is_featured: false 
  });
  
  const set = (k: string, v: any) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="bg-white/5 border border-white/15 rounded-xl p-5 space-y-4">
      <div className="grid sm:grid-cols-2 gap-3">
        <input placeholder="Client / Business Name *" value={form.client_name} onChange={(e) => set("client_name", e.target.value)}
          className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold" />
        <input placeholder="Industry" value={form.industry || ""} onChange={(e) => set("industry", e.target.value)}
          className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold" />
      </div>
      <div className="grid sm:grid-cols-3 gap-3">
        <input placeholder="Revenue Added (e.g. +TZS 120M)" value={form.result_revenue || ""} onChange={(e) => set("result_revenue", e.target.value)}
          className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold" />
        <input placeholder="Growth % (e.g. +180%)" value={form.result_growth || ""} onChange={(e) => set("result_growth", e.target.value)}
          className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold" />
        <input placeholder="Timeline (e.g. 8 months)" value={form.result_time || ""} onChange={(e) => set("result_time", e.target.value)}
          className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold" />
      </div>
      <textarea placeholder="The challenge they faced…" rows={2} value={form.challenge || ""} onChange={(e) => set("challenge", e.target.value)}
        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold resize-none" />
      <textarea placeholder="The solution / what you did…" rows={2} value={form.solution || ""} onChange={(e) => set("solution", e.target.value)}
        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold resize-none" />
      <textarea placeholder="Client quote (optional)" rows={2} value={form.quote || ""} onChange={(e) => set("quote", e.target.value)}
        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold resize-none" />
      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" checked={form.is_featured} onChange={(e) => set("is_featured", e.target.checked)} className="accent-gold" />
        <span className="text-white/60 text-sm">Featured case study</span>
      </label>
      <div className="flex gap-2">
        <button onClick={() => onSave(form)} disabled={!form.client_name}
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

export default function ResultsAdminPage() {
  const [items, setItems] = useState<CaseStudy[]>([]);
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    const { data } = await getAllCaseStudies();
    setItems((data as CaseStudy[]) || []);
    setLoading(false);
  }

  async function handleCreate(data: CaseStudy) {
    const { data: responseData, error } = await createCaseStudy(data);
    
    if (error) {
      alert("Error saving: " + error.message);
      return;
    }

    // Supabase returns an array of the inserted item(s)
    if (responseData && responseData[0]) {
      setItems([responseData[0], ...items]);
      setAdding(false);
    } else {
      // Fallback: reload data if response is empty but successful
      loadData();
      setAdding(false);
    }
  }

  async function handleUpdate(id: string, data: CaseStudy) {
    const { error } = await updateCaseStudy(id, data);
    
    if (error) {
      alert("Update failed: " + error.message);
      return;
    }

    setItems(items.map((i) => (i.id === id ? { ...i, ...data } : i)));
    setEditingId(null);
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this case study?")) return;
    const { error } = await deleteCaseStudy(id);
    
    if (error) {
      alert("Delete failed: " + error.message);
      return;
    }

    setItems(items.filter((i) => i.id !== id));
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl font-semibold text-white">Case Studies</h1>
          <p className="text-white/40 font-mono text-sm mt-1">{items.length} results documented</p>
        </div>
        <button onClick={() => setAdding(true)}
          className="flex items-center gap-2 bg-gold hover:bg-gold-light text-navy font-semibold px-5 py-2.5 rounded-xl text-sm transition-all">
          <Plus size={15} /> Add Case Study
        </button>
      </div>

      {adding && <div className="mb-6"><CaseForm onSave={handleCreate} onCancel={() => setAdding(false)} /></div>}

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin" />
        </div>
      ) : items.length === 0 && !adding ? (
        <div className="bg-white/3 border border-white/8 rounded-2xl p-12 text-center">
          <BarChart3 size={36} className="text-white/20 mx-auto mb-3" />
          <p className="text-white/40">No case studies yet. Add your best client results here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((cs, idx) => (
            /* Using ID as key, with index as a safe fallback for the React warning */
            <div key={cs.id || `item-${idx}`}>
              {editingId === cs.id && cs.id ? (
                <CaseForm initial={cs} onSave={(data) => handleUpdate(cs.id!, data)} onCancel={() => setEditingId(null)} />
              ) : (
                <div className="bg-white/3 border border-white/8 rounded-xl p-5 hover:border-white/15 transition-all">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="font-semibold text-white">{cs.client_name}</p>
                        {cs.industry && <span className="text-white/30 text-xs font-mono">• {cs.industry}</span>}
                        {cs.is_featured && <span className="bg-gold/10 text-gold text-xs font-mono px-2 py-0.5 rounded-full">Featured</span>}
                      </div>
                      <div className="flex gap-4 text-xs font-mono text-white/40">
                        {cs.result_revenue && <span className="text-green-400">{cs.result_revenue}</span>}
                        {cs.result_growth && <span className="text-blue-400">{cs.result_growth}</span>}
                        {cs.result_time && <span>{cs.result_time}</span>}
                      </div>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button onClick={() => setEditingId(cs.id!)} className="bg-white/5 hover:bg-white/10 text-white/40 text-xs px-3 py-1.5 rounded-lg font-mono transition-all">Edit</button>
                      <button onClick={() => handleDelete(cs.id!)} className="bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs px-2 py-1.5 rounded-lg transition-all">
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