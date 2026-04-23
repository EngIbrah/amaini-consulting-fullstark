export const dynamic = 'force-dynamic';
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Link from "next/link";
import { getPostBySlug, getCommentsByPost, getPostLikesCount } from "@/lib/supabase";
import { Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import BlogEngagement from "@/components/blog/BlogEngagement";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data: post, error } = await getPostBySlug(slug);

  if (error || !post) notFound();

  const [{ data: comments }, { count: likesCount }] = await Promise.all([
    getCommentsByPost(post.id),
    getPostLikesCount(post.id),
  ]);

  const formattedDate = new Date(post.created_at).toLocaleDateString("en-TZ", {
    year: "numeric", month: "long", day: "numeric",
  });

  function renderContent(content: string) {
    if (!content) return "";
    return content
      .split(/\n\n+/)
      .map((block) => {
        const trimmed = block.trim();
        if (!trimmed) return "";
        if (trimmed.startsWith("## ")) {
          return `<h2 class="text-3xl font-display font-bold text-navy mt-12 mb-6">${trimmed.replace(/^##\s+/, "")}</h2>`;
        }
        if (trimmed.startsWith("### ")) {
          return `<h3 class="text-xl font-display font-semibold text-navy mt-8 mb-4">${trimmed.replace(/^###\s+/, "")}</h3>`;
        }
        if (trimmed.startsWith("> ")) {
          return `<blockquote class="border-l-4 border-gold bg-navy/5 p-6 my-8 italic text-navy/80">${trimmed.replace(/^>\s+/, "")}</blockquote>`;
        }
        if (trimmed.startsWith("[ ]") || trimmed.startsWith("- ")) {
          const items = trimmed.split("\n").map((line) => {
            const cleanText = line
              .replace(/^\[\s\]\s|^-\s+/, "")
              .replace(/\*\*(.*?)\*\*/g, "$1")
              .trim();
            if (line.startsWith("[ ]")) {
              return `<li class="flex items-start gap-3 mb-4">
                <span class="mt-1 w-5 h-5 border-2 border-gold/40 rounded-sm flex-shrink-0"></span>
                <span class="text-lg text-navy/80 font-medium">${cleanText}</span>
              </li>`;
            }
            return `<li class="list-disc ml-5 text-lg text-navy/70 mb-2">${cleanText}</li>`;
          }).join("");
          return `<ul class="my-8 space-y-2">${items}</ul>`;
        }
        const parsed = trimmed
          .replace(/\*\*(.*?)\*\*/g, "<strong class='text-navy font-bold'>$1</strong>")
          .replace(/\*(.*?)\*/g, "<em>$1</em>");
        return `<p class="text-lg leading-relaxed text-navy/70 mb-6">${parsed}</p>`;
      })
      .join("");
  }

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-40 pb-16 bg-navy relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,151,58,0.05),transparent_70%)]" />
          <div className="max-w-3xl mx-auto px-6 relative z-10">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-white/40 hover:text-gold text-xs font-mono uppercase tracking-widest mb-8 transition-colors group"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              Back to Blog
            </Link>
            <div className="flex items-center gap-4 mb-6 flex-wrap">
              <span className="bg-gold text-navy text-[10px] font-mono font-black uppercase tracking-[0.2em] px-3 py-1 rounded-sm">
                {post.category}
              </span>
              <span className="text-white/30 text-[10px] font-mono uppercase tracking-widest flex items-center gap-1">
                <Clock size={12} /> {post.read_time} min read
              </span>
              <span className="text-white/30 text-[10px] font-mono uppercase tracking-widest">
                {formattedDate}
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="text-white/50 text-xl font-light leading-relaxed">{post.excerpt}</p>
            )}
          </div>
        </section>

        {/* Content */}
        <section className="py-20 bg-[#FDFCF9]">
          <div className="max-w-3xl mx-auto px-6">
            {post.cover_image && (
              <div className="rounded-sm overflow-hidden mb-12 aspect-video shadow-2xl border border-navy/5">
                <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover" />
              </div>
            )}

            <div
              className="prose-custom"
              dangerouslySetInnerHTML={{ __html: renderContent(post.content || "") }}
            />

            {/* CTA */}
            <div className="mt-20 bg-navy rounded-sm p-10 md:p-16 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gold" />
              <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Apply This?
              </h3>
              <p className="text-white/40 text-lg mb-10 font-light">
                Book a private diagnostic call and let's look at your specific growth levers.
              </p>
              <Link
                href="/book"
                className="inline-flex items-center gap-4 bg-gold text-navy font-black px-10 py-5 rounded-sm hover:bg-white transition-all group"
              >
                <span className="uppercase tracking-[0.2em] text-xs">Book Free Consultation</span>
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>

            {/* ── Engagement: Likes + Comments ── */}
            <BlogEngagement
              postId={post.id}
              initialLikes={likesCount || 0}
              initialComments={comments || []}
            />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
