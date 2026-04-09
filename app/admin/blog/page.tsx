import Link from "next/link";
import { getAllPosts } from "@/lib/supabase";
import { supabaseAdmin } from "@/lib/supabase";
import { BookOpen, Plus, Edit, Eye, Heart, MessageSquare, BarChart2 } from "lucide-react";

export default async function AdminBlogPage() {
  let posts: any[] = [];
  let engagementMap: Record<string, { total_views: number; total_likes: number; total_comments: number }> = {};

  try {
    const { data } = await getAllPosts();
    posts = data || [];
  } catch {}

  try {
    const { data: engagement } = await supabaseAdmin
      .from("post_engagement_stats")
      .select("*");
    if (engagement) {
      engagement.forEach((e: any) => {
        engagementMap[e.post_id] = {
          total_views: e.total_views || 0,
          total_likes: e.total_likes || 0,
          total_comments: e.total_comments || 0,
        };
      });
    }
  } catch {}

  const published = posts.filter((p) => p.is_published);
  const drafts = posts.filter((p) => !p.is_published);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl font-semibold text-white">Blog Posts</h1>
          <p className="text-white/40 font-mono text-sm mt-1">
            {published.length} published · {drafts.length} drafts · {posts.length} total
          </p>
        </div>
        <Link
          href="/admin/blog/new"
          className="flex items-center gap-2 bg-gold hover:bg-gold-light text-navy font-semibold px-5 py-2.5 rounded-xl text-sm transition-all"
        >
          <Plus size={15} />
          New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-12 text-center">
          <BookOpen size={36} className="text-white/20 mx-auto mb-3" />
          <p className="text-white/40 mb-4">No blog posts yet. Write your first post to start building SEO.</p>
          <Link
            href="/admin/blog/new"
            className="bg-gold text-navy font-semibold px-6 py-2.5 rounded-xl text-sm inline-flex items-center gap-2"
          >
            <Plus size={14} /> Write First Post
          </Link>
        </div>
      ) : (
        <div className="space-y-8">

          {/* ── Published Posts ── */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              <h2 className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest">
                Published ({published.length})
              </h2>
            </div>
            {published.length === 0 ? (
              <p className="text-white/20 text-sm font-mono px-2">No published posts yet.</p>
            ) : (
              <div className="space-y-2">
                {published.map((p) => {
                  const eng = engagementMap[p.id] || { total_views: 0, total_likes: 0, total_comments: 0 };
                  return (
                    <div
                      key={p.id}
                      className="bg-white/[0.03] border border-white/[0.07] hover:border-white/15 rounded-xl p-4 flex items-center gap-4 transition-all group"
                    >
                      {/* Post Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5">
                          <h3 className="font-semibold text-white text-sm truncate">{p.title}</h3>
                          {p.category && (
                            <span className="text-[10px] font-mono text-gold/60 border border-gold/20 px-2 py-0.5 rounded-full flex-shrink-0">
                              {p.category}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="text-white/25 text-xs font-mono">
                            {new Date(p.created_at).toLocaleDateString("en-TZ", {
                              day: "numeric", month: "short", year: "numeric"
                            })}
                          </span>
                          <span className="text-white/15 text-xs">·</span>
                          <span className="text-white/25 text-xs font-mono">{p.read_time} min read</span>
                          {/* Engagement */}
                          <span className="text-white/15 text-xs">·</span>
                          <span className="flex items-center gap-1 text-white/30 text-xs font-mono">
                            <BarChart2 size={10} className="text-gold/40" />
                            {eng.total_views.toLocaleString()} views
                          </span>
                          <span className="flex items-center gap-1 text-white/30 text-xs font-mono">
                            <Heart size={10} className="text-red-400/50" />
                            {eng.total_likes}
                          </span>
                          <span className="flex items-center gap-1 text-white/30 text-xs font-mono">
                            <MessageSquare size={10} className="text-blue-400/50" />
                            {eng.total_comments}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Link
                          href={`/admin/blog/${p.id}`}
                          className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 text-white/50 hover:text-white text-xs px-3 py-1.5 rounded-lg transition-all font-mono"
                        >
                          <Edit size={11} /> Edit
                        </Link>
                        <Link
                          href={`/blog/${p.slug}`}
                          target="_blank"
                          className="flex items-center gap-1.5 bg-gold/10 hover:bg-gold/20 text-gold text-xs px-3 py-1.5 rounded-lg transition-all font-mono"
                        >
                          <Eye size={11} /> View
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* ── Draft Posts ── */}
          <section>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <h2 className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest">
                Drafts ({drafts.length})
              </h2>
            </div>
            {drafts.length === 0 ? (
              <p className="text-white/20 text-sm font-mono px-2">No drafts saved.</p>
            ) : (
              <div className="space-y-2">
                {drafts.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white/[0.02] border border-white/[0.05] hover:border-white/10 rounded-xl p-4 flex items-center gap-4 transition-all opacity-70 hover:opacity-100"
                  >
                    {/* Post Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <h3 className="font-semibold text-white/60 text-sm truncate">{p.title}</h3>
                        {p.category && (
                          <span className="text-[10px] font-mono text-white/20 border border-white/10 px-2 py-0.5 rounded-full flex-shrink-0">
                            {p.category}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-white/20 text-xs font-mono">
                          {new Date(p.created_at).toLocaleDateString("en-TZ", {
                            day: "numeric", month: "short", year: "numeric"
                          })}
                        </span>
                        <span className="text-white/10 text-xs">·</span>
                        <span className="text-white/20 text-xs font-mono">{p.read_time} min read</span>
                        <span className="text-white/10 text-xs">·</span>
                        <span className="text-[10px] font-mono text-amber-400/50 border border-amber-400/20 px-2 py-0.5 rounded-full">
                          Draft
                        </span>
                      </div>
                    </div>

                    {/* Actions — edit only for drafts */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Link
                        href={`/admin/blog/${p.id}`}
                        className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 text-white/40 hover:text-white text-xs px-3 py-1.5 rounded-lg transition-all font-mono"
                      >
                        <Edit size={11} /> Edit
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

        </div>
      )}
    </div>
  );
}