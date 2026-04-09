import { getLeads } from "@/lib/supabase";
import { Users, Download } from "lucide-react";

// FORCE NEXT.JS TO FETCH FRESH DATA ON EVERY LOAD
export const revalidate = 0; 

export default async function LeadsPage() {
  let leads: any[] = [];
  
  try {
    const { data, error } = await getLeads();
    if (error) throw error;
    // Ensure leads is always an array
    leads = data || [];
  } catch (err) {
    console.error("Error fetching leads:", err);
  }

  // LOGIC CHECK: Ensure CSV doesn't break if full_name or email is null
  const csvData = [
    "Name,Email,Source,Date", 
    ...leads.map((l) => {
      const name = l.full_name || "N/A";
      const email = l.email || "N/A";
      const source = l.source || "Direct";
      const date = l.created_at ? new Date(l.created_at).toLocaleDateString() : "N/A";
      return `"${name}","${email}","${source}","${date}"`;
    })
  ].join("\n");

  const csvUrl = `data:text/csv;charset=utf-8,${encodeURIComponent(csvData)}`;

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl font-semibold text-white">Email Leads</h1>
          <p className="text-white/40 font-mono text-sm mt-1">{leads.length} blueprint downloads</p>
        </div>
        {leads.length > 0 && (
          <a href={csvUrl} download="amani-leads.csv"
            className="flex items-center gap-2 bg-gold/10 hover:bg-gold/20 border border-gold/30 text-gold px-4 py-2 rounded-xl text-sm font-medium transition-all">
            <Download size={15} />
            Export CSV
          </a>
        )}
      </div>

      {leads.length === 0 ? (
        <div className="bg-white/3 border border-white/8 rounded-2xl p-12 text-center">
          <Users size={36} className="text-white/20 mx-auto mb-3" />
          <p className="text-white/40">No leads yet. Promote your blueprint download to collect leads.</p>
        </div>
      ) : (
        <div className="bg-white/3 border border-white/8 rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead className="border-b border-white/8">
              <tr>
                {["Name", "Email", "Source", "Date"].map((h) => (
                  <th key={h} className="text-left p-4 text-white/30 text-xs font-mono uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {leads.map((l) => (
                <tr key={l.id} className="hover:bg-white/2 transition-colors">
                  <td className="p-4 text-white text-sm font-medium">{l.full_name || "N/A"}</td>
                  <td className="p-4 text-white/60 text-sm font-mono">{l.email}</td>
                  <td className="p-4">
                    <span className="bg-gold/10 text-gold text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border border-gold/20">
                      {l.source || "Blueprint"}
                    </span>
                  </td>
                  <td className="p-4 text-white/30 text-xs font-mono">
                    {l.created_at ? new Date(l.created_at).toLocaleDateString("en-TZ") : "N/A"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}