import { getProductOrders } from "@/lib/supabase";
import { Package, MessageCircle } from "lucide-react";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  paid: "bg-green-500/10 text-green-400 border-green-500/20",
  fulfilled: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  refunded: "bg-red-500/10 text-red-400 border-red-500/20",
};

export default async function OrdersPage() {
  let orders: any[] = [];
  try {
    const { data } = await getProductOrders();
    orders = data || [];
  } catch {}

  const totalRevenue = orders.filter((o) => o.status === "paid").reduce((s, o) => s + (o.amount || 0), 0);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-semibold text-white">Product Orders</h1>
        <p className="text-white/40 font-mono text-sm mt-1">{orders.length} orders • TZS {totalRevenue.toLocaleString()} confirmed revenue</p>
      </div>

      {totalRevenue > 0 && (
        <div className="bg-gradient-to-r from-gold/10 to-gold/5 border border-gold/20 rounded-xl p-5 mb-6 flex items-center justify-between">
          <p className="text-white/60 text-sm">Confirmed Revenue (Paid Orders)</p>
          <p className="font-mono text-2xl font-semibold text-gold">TZS {totalRevenue.toLocaleString()}</p>
        </div>
      )}

      {orders.length === 0 ? (
        <div className="bg-white/3 border border-white/8 rounded-2xl p-12 text-center">
          <Package size={36} className="text-white/20 mx-auto mb-3" />
          <p className="text-white/40">No orders yet. Once customers buy products, orders will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <div key={o.id} className="bg-white/3 border border-white/8 rounded-xl p-5 hover:border-white/15 transition-all">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-semibold text-white text-sm">{o.buyer_name}</h3>
                  <p className="text-white/40 text-xs font-mono">{o.product_title}</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-xs font-mono px-2.5 py-1 rounded-full border ${STATUS_COLORS[o.status] || STATUS_COLORS.pending}`}>{o.status}</span>
                  {o.amount && <span className="font-mono text-sm text-white font-medium">TZS {o.amount.toLocaleString()}</span>}
                  <span className="text-white/20 text-xs font-mono">{new Date(o.created_at).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 text-xs text-white/40 font-mono mb-3">
                <span>{o.buyer_email}</span>
                {o.buyer_phone && <span>{o.buyer_phone}</span>}
                <span>via {o.payment_method}</span>
              </div>
              <div className="flex gap-2">
                {o.buyer_phone && (
                  <a href={`https://wa.me/${o.buyer_phone.replace(/\D/g, "")}?text=Hello%20${encodeURIComponent(o.buyer_name)}%2C%20thank%20you%20for%20your%20order%20of%20${encodeURIComponent(o.product_title || "")}%21`}
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 bg-green-500/10 hover:bg-green-500/20 text-green-400 text-xs px-3 py-1.5 rounded-lg transition-all">
                    <MessageCircle size={11} /> WhatsApp
                  </a>
                )}
                <a href={`mailto:${o.buyer_email}`}
                  className="bg-white/5 hover:bg-white/10 text-white/40 text-xs px-3 py-1.5 rounded-lg transition-all">
                  Email Receipt
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
