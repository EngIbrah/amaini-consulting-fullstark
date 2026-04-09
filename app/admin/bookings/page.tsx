import { getBookings } from "@/lib/supabase";
import { Calendar, Phone, Mail, Building, MessageSquare } from "lucide-react";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  confirmed: "bg-green-500/10 text-green-400 border-green-500/20",
  completed: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  cancelled: "bg-red-500/10 text-red-400 border-red-500/20",
};

export default async function BookingsPage() {
  let bookings: any[] = [];
  try {
    const { data } = await getBookings();
    bookings = data || [];
  } catch {}

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-semibold text-white">Bookings</h1>
        <p className="text-white/40 font-mono text-sm mt-1">{bookings.length} total consultation requests</p>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white/3 border border-white/8 rounded-2xl p-12 text-center">
          <Calendar size={36} className="text-white/20 mx-auto mb-3" />
          <p className="text-white/40">No bookings yet. Share your site to get your first consultation request.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => (
            <div key={b.id} className="bg-white/3 border border-white/8 rounded-xl p-5 hover:border-white/15 transition-all">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-semibold text-white">{b.full_name}</h3>
                  {b.business_name && <p className="text-white/40 text-xs font-mono flex items-center gap-1 mt-0.5"><Building size={10} />{b.business_name}</p>}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-mono px-2.5 py-1 rounded-full border ${STATUS_COLORS[b.status] || STATUS_COLORS.pending}`}>{b.status}</span>
                  <span className="text-white/30 text-xs font-mono">{new Date(b.created_at).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="grid sm:grid-cols-3 gap-3 text-sm">
                <div className="flex items-center gap-2 text-white/50"><Mail size={13} className="text-gold/50" />{b.email}</div>
                <div className="flex items-center gap-2 text-white/50"><Phone size={13} className="text-gold/50" />{b.phone}</div>
                {b.challenge && <div className="flex items-center gap-2 text-white/50"><MessageSquare size={13} className="text-gold/50" />{b.challenge}</div>}
              </div>
              {b.business_stage && (
                <div className="mt-2 text-xs font-mono text-white/30">Stage: {b.business_stage}</div>
              )}
              <div className="mt-3 pt-3 border-t border-white/5 flex gap-2">
                <a href={`https://wa.me/${b.phone?.replace(/\D/g, "")}?text=Hello%20${encodeURIComponent(b.full_name)}%2C%20thank%20you%20for%20booking%20a%20consultation%20with%20Amani%20Consulting.`}
                  target="_blank" rel="noopener noreferrer"
                  className="bg-green-500/10 hover:bg-green-500/20 text-green-400 text-xs font-mono px-3 py-1.5 rounded-lg transition-all">
                  WhatsApp Reply
                </a>
                <a href={`mailto:${b.email}`}
                  className="bg-white/5 hover:bg-white/10 text-white/50 text-xs font-mono px-3 py-1.5 rounded-lg transition-all">
                  Email
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
