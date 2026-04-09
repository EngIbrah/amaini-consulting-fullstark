import { getMessages } from "@/lib/supabase";
import { Mail, MailOpen } from "lucide-react";

export default async function MessagesPage() {
  let messages: any[] = [];
  try {
    const { data } = await getMessages();
    messages = data || [];
  } catch {}

  const unread = messages.filter((m) => !m.is_read).length;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-display text-4xl font-semibold text-white">Messages</h1>
        <p className="text-white/40 font-mono text-sm mt-1">{unread} unread of {messages.length} total</p>
      </div>

      {messages.length === 0 ? (
        <div className="bg-white/3 border border-white/8 rounded-2xl p-12 text-center">
          <Mail size={36} className="text-white/20 mx-auto mb-3" />
          <p className="text-white/40">No messages yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((m) => (
            <div key={m.id} className={`border rounded-xl p-5 transition-all ${m.is_read ? "bg-white/2 border-white/5" : "bg-white/5 border-white/15"}`}>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  {m.is_read ? <MailOpen size={15} className="text-white/20" /> : <Mail size={15} className="text-gold" />}
                  <span className={`font-semibold text-sm ${m.is_read ? "text-white/60" : "text-white"}`}>{m.full_name}</span>
                  <span className="text-white/30 text-xs font-mono">{m.email}</span>
                </div>
                <span className="text-white/20 text-xs font-mono flex-shrink-0">{new Date(m.created_at).toLocaleDateString()}</span>
              </div>
              {m.subject && <p className="text-white/50 text-xs mb-2 font-mono">Re: {m.subject}</p>}
              <p className="text-white/60 text-sm leading-relaxed">{m.message}</p>
              <div className="mt-3 flex gap-2">
                <a href={`mailto:${m.email}?subject=Re: ${m.subject || "Your message to Amani Consulting"}`}
                  className="bg-gold/10 hover:bg-gold/20 border border-gold/20 text-gold text-xs px-3 py-1.5 rounded-lg font-mono transition-all">
                  Reply by Email
                </a>
                <a href={`https://wa.me/${m.phone?.replace(/\D/g,"")}` }
                  className="bg-green-500/10 hover:bg-green-500/20 text-green-400 text-xs px-3 py-1.5 rounded-lg font-mono transition-all">
                  WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
