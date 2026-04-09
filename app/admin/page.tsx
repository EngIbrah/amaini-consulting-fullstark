import Link from "next/link";
import { getDashboardStats } from "@/lib/supabase";
import { Calendar, Mail, Users, BookOpen, TrendingUp, ShoppingBag, Package, ArrowRight, Bell, Star } from "lucide-react";

export default async function AdminDashboard() {
  let stats = {
    totalBookings: 0, pendingBookings: 0, newBookingsThisWeek: 0,
    unreadMessages: 0, totalMessages: 0,
    totalLeads: 0, newLeadsThisWeek: 0,
    publishedPosts: 0, totalPosts: 0,
    publishedProducts: 0, totalProducts: 0,
    totalOrders: 0, pendingOrders: 0, totalRevenue: 0,
  };

  try {
    stats = await getDashboardStats();
  } catch {}

  const cards = [
    { label: "Pending Bookings", value: stats.pendingBookings, sub: `${stats.newBookingsThisWeek} new this week`, icon: Calendar, href: "/admin/bookings", color: "from-blue-500/10 to-blue-600/5", iconColor: "text-blue-400" },
    { label: "Unread Messages", value: stats.unreadMessages, sub: `${stats.totalMessages} total`, icon: Mail, href: "/admin/messages", color: "from-purple-500/10 to-purple-600/5", iconColor: "text-purple-400" },
    { label: "Email Leads", value: stats.totalLeads, sub: `${stats.newLeadsThisWeek} new this week`, icon: Users, href: "/admin/leads", color: "from-green-500/10 to-green-600/5", iconColor: "text-green-400" },
    { label: "Blog Posts", value: stats.publishedPosts, sub: `${stats.totalPosts} total drafts`, icon: BookOpen, href: "/admin/blog", color: "from-gold/10 to-gold/5", iconColor: "text-gold" },
    { label: "Products Published", value: stats.publishedProducts, sub: `${stats.totalProducts} total`, icon: ShoppingBag, href: "/admin/products", color: "from-teal-500/10 to-teal-600/5", iconColor: "text-teal-400" },
    { label: "Pending Orders", value: stats.pendingOrders, sub: `${stats.totalOrders} total orders`, icon: Package, href: "/admin/orders", color: "from-orange-500/10 to-orange-600/5", iconColor: "text-orange-400" },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl font-semibold text-white">Good morning,</h1>
          <p className="text-white/40 font-mono text-sm mt-1">{new Date().toLocaleDateString("en-TZ", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
        </div>
        {(stats.pendingBookings > 0 || stats.unreadMessages > 0) && (
          <div className="flex items-center gap-2 bg-gold/10 border border-gold/20 text-gold px-4 py-2 rounded-full text-sm">
            <Bell size={14} />
            {stats.pendingBookings + stats.unreadMessages} items need attention
          </div>
        )}
      </div>

      {/* Revenue highlight */}
      {stats.totalRevenue > 0 && (
        <div className="bg-gradient-to-r from-gold/10 to-gold-dark/5 border border-gold/20 rounded-2xl p-6 mb-6">
          <p className="text-white/40 text-xs font-mono uppercase tracking-widest mb-1">Total Revenue (Paid Orders)</p>
          <p className="font-display text-5xl font-semibold text-gold">TZS {stats.totalRevenue.toLocaleString()}</p>
        </div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {cards.map(({ label, value, sub, icon: Icon, href, color, iconColor }) => (
          <Link key={href} href={href} className={`bg-gradient-to-br ${color} border border-white/8 rounded-2xl p-5 hover:border-white/20 transition-all group`}>
            <div className="flex items-start justify-between mb-3">
              <Icon size={18} className={iconColor} />
              <ArrowRight size={13} className="text-white/20 group-hover:text-white/40 transition-colors" />
            </div>
            <p className="font-mono text-3xl font-semibold text-white mb-1">{value}</p>
            <p className="text-white/60 text-xs font-medium">{label}</p>
            <p className="text-white/30 text-xs font-mono mt-0.5">{sub}</p>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white/3 border border-white/8 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-4 text-sm">Quick Actions</h3>
          <div className="space-y-2">
            {[
              ["/admin/blog/new", BookOpen, "Write new blog post"],
              ["/admin/products/new", ShoppingBag, "Add new product"],
              ["/admin/testimonials", Star, "Add testimonial"],
              ["/admin/settings", Package, "Update settings"],
            ].map(([href, Icon, label]) => (
              <Link key={href as string} href={href as string} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-white/5 transition-colors group">
                <Icon size={15} className="text-gold flex-shrink-0" />
                <span className="text-white/60 text-sm group-hover:text-white transition-colors">{label as string}</span>
                <ArrowRight size={12} className="text-white/20 ml-auto group-hover:text-gold transition-colors" />
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-white/3 border border-white/8 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-4 text-sm">Site Health</h3>
          <div className="space-y-3">
            {[
              ["Blog Posts", `${stats.publishedPosts} published`, stats.publishedPosts > 0],
              ["Products", `${stats.publishedProducts} live`, stats.publishedProducts > 0],
              ["Lead Magnet", "Active & collecting", true],
              ["Booking Form", "Active", true],
            ].map(([label, status, ok]) => (
              <div key={label as string} className="flex items-center justify-between">
                <span className="text-white/50 text-xs">{label as string}</span>
                <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${ok ? "bg-green-500/10 text-green-400" : "bg-yellow-500/10 text-yellow-400"}`}>
                  {status as string}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
