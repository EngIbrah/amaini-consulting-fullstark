import Link from "next/link";
import { getAllProducts } from "@/lib/supabase";
import { ShoppingBag, Plus, Edit, Eye, EyeOff } from "lucide-react";

export default async function AdminProductsPage() {
  let products: any[] = [];
  try {
    const { data } = await getAllProducts();
    products = data || [];
  } catch {}

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl font-semibold text-white">Products</h1>
          <p className="text-white/40 font-mono text-sm mt-1">{products.length} total products</p>
        </div>
        <Link href="/admin/products/new"
          className="flex items-center gap-2 bg-gold hover:bg-gold-light text-navy font-semibold px-5 py-2.5 rounded-xl text-sm transition-all">
          <Plus size={15} />
          New Product
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="bg-white/3 border border-white/8 rounded-2xl p-12 text-center">
          <ShoppingBag size={36} className="text-white/20 mx-auto mb-3" />
          <p className="text-white/40 mb-4">No products yet. Add your first digital product to start selling.</p>
          <Link href="/admin/products/new" className="bg-gold text-navy font-semibold px-6 py-2.5 rounded-xl text-sm inline-flex items-center gap-2">
            <Plus size={14} /> Add First Product
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {products.map((p) => (
            <div key={p.id} className="bg-white/3 border border-white/8 rounded-xl p-4 flex items-center gap-4 hover:border-white/15 transition-all">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-white text-sm truncate">{p.title}</h3>
                  <span className="text-xs font-mono text-white/30 border border-white/10 px-2 py-0.5 rounded-full flex-shrink-0">{p.type}</span>
                </div>
                <p className="text-white/40 text-xs font-mono">TZS {p.price?.toLocaleString()} • {p.is_published ? "Published" : "Draft"}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${p.is_published ? "bg-green-400" : "bg-white/20"}`} />
                <Link href={`/admin/products/${p.id}`}
                  className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 text-white/60 text-xs px-3 py-1.5 rounded-lg transition-all font-mono">
                  <Edit size={12} /> Edit
                </Link>
                {p.is_published && (
                  <Link href={`/store/${p.slug}`} target="_blank"
                    className="flex items-center gap-1.5 bg-gold/10 hover:bg-gold/20 text-gold text-xs px-3 py-1.5 rounded-lg transition-all font-mono">
                    <Eye size={12} /> View
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
