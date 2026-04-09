"use client";
import { useState, useEffect } from "react";
import { Settings, Save, CheckCircle } from "lucide-react";
import { getSettings, updateSetting } from "@/lib/supabase";

const SETTING_GROUPS = [
  {
    label: "Coach Profile",
    fields: [
      { key: "coach_name", label: "Coach Name", placeholder: "Dr. Amani Mwangi" },
      { key: "coach_title", label: "Title / Tagline", placeholder: "Business Growth Coach & Strategist" },
    ],
  },
  {
    label: "Contact Details",
    fields: [
      { key: "phone", label: "Phone Number", placeholder: "+255 712 345 678" },
      { key: "email", label: "Email Address", placeholder: "hello@amaniconsulting.co.tz" },
      { key: "whatsapp", label: "WhatsApp Number (no +)", placeholder: "255712345678" },
    ],
  },
  {
    label: "Social Media",
    fields: [
      { key: "instagram", label: "Instagram Handle", placeholder: "amaniconsulting" },
      { key: "linkedin", label: "LinkedIn Handle", placeholder: "amaniconsulting" },
      { key: "twitter", label: "Twitter / X Handle", placeholder: "amaniconsulting" },
    ],
  },
  {
    label: "Homepage Stats",
    fields: [
      { key: "clients_count", label: "Clients Coached", placeholder: "200+" },
      { key: "years_experience", label: "Years Experience", placeholder: "12+" },
      { key: "revenue_generated", label: "Revenue Generated", placeholder: "TZS 2.5B+" },
      { key: "success_rate", label: "Success Rate", placeholder: "94%" },
    ],
  },
  {
    label: "Lead Magnet",
    fields: [
      { key: "blueprint_url", label: "Blueprint PDF URL", placeholder: "/downloads/business-growth-blueprint.pdf" },
    ],
  },
];

export default function SettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getSettings().then((data) => { setSettings(data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  async function handleSave() {
    setSaving(true);
    await Promise.all(
      Object.entries(settings).map(([key, value]) => updateSetting(key, value))
    );
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  if (loading) return (
    <div className="p-8 flex justify-center"><div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin mt-12" /></div>
  );

  return (
    <div className="p-8 max-w-2xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl font-semibold text-white">Settings</h1>
          <p className="text-white/40 font-mono text-sm mt-1">Manage all site content from here</p>
        </div>
        <button onClick={handleSave} disabled={saving}
          className="flex items-center gap-2 bg-gold hover:bg-gold-light text-navy font-semibold px-5 py-2.5 rounded-xl text-sm transition-all disabled:opacity-60">
          {saved ? <CheckCircle size={15} /> : <Save size={15} />}
          {saving ? "Saving..." : saved ? "Saved!" : "Save All"}
        </button>
      </div>

      <div className="space-y-6">
        {SETTING_GROUPS.map((group) => (
          <div key={group.label} className="bg-white/3 border border-white/8 rounded-xl p-5">
            <h3 className="text-white/40 text-xs font-mono uppercase tracking-widest mb-4">{group.label}</h3>
            <div className="space-y-3">
              {group.fields.map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label className="text-white/60 text-xs mb-1 block">{label}</label>
                  <input
                    type="text"
                    value={settings[key] || ""}
                    onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                    placeholder={placeholder}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/20 focus:outline-none focus:border-gold"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-white/8">
        <p className="text-white/20 text-xs font-mono">Changes take effect immediately after saving.</p>
      </div>
    </div>
  );
}
