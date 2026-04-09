"use client";
import { useState, useEffect } from "react";
import { Heart, MessageSquare, Send, CornerDownRight, ChevronDown, ChevronUp, LogOut } from "lucide-react";
import { createComment } from "@/lib/supabase";
import { createClient } from "@/lib/supabase/client";
import AuthModal from "./AuthModal";

interface Comment {
  id: string;
  post_id: string;
  parent_id: string | null;
  content: string;
  user_id: string | null;
  guest_name: string | null;
  created_at: string;
}

interface Props {
  postId: string;
  initialLikes: number;
  initialComments: Comment[];
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString("en-TZ", { day: "numeric", month: "short" });
}

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

function getAvatarColor(name: string) {
  const colors = [
    "bg-gold/20 text-gold",
    "bg-blue-500/20 text-blue-400",
    "bg-emerald-500/20 text-emerald-400",
    "bg-purple-500/20 text-purple-400",
    "bg-rose-500/20 text-rose-400",
  ];
  return colors[name.charCodeAt(0) % colors.length];
}

export default function BlogEngagement({ postId, initialLikes, initialComments }: Props) {
  const supabase = createClient();

  // Auth state
  const [user, setUser] = useState<any>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Engagement state
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [collapsedThreads, setCollapsedThreads] = useState<Set<string>>(new Set());

  // Comment form state
  const [content, setContent] = useState("");
  const [replyContent, setReplyContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [replySubmitting, setReplySubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  // Pending comment to post after auth
  const [pendingComment, setPendingComment] = useState<{ content: string; parentId: string | null } | null>(null);

  // Check auth on mount
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null);
      setAuthChecked(true);
    });
    // Listen for auth changes (login/logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  // After auth success — auto-post pending comment
  async function handleAuthSuccess(loggedInUser: any) {
    setUser(loggedInUser);
    setShowAuthModal(false);
    if (pendingComment) {
      await postComment(pendingComment.content, pendingComment.parentId, loggedInUser);
      setPendingComment(null);
    }
  }

  // Core comment poster
  async function postComment(text: string, parentId: string | null, currentUser: any) {
    const displayName = currentUser.user_metadata?.full_name || currentUser.email?.split("@")[0] || "Member";
    const { error } = await createComment({
      post_id: postId,
      content: text.trim(),
      parent_id: parentId,
      user_id: currentUser.id,
      guest_name: displayName,
    });
    if (!error) {
      const optimistic: Comment = {
        id: crypto.randomUUID(),
        post_id: postId,
        parent_id: parentId,
        content: text.trim(),
        user_id: currentUser.id,
        guest_name: displayName,
        created_at: new Date().toISOString(),
      };
      setComments((prev) => [...prev, optimistic]);
      setSuccessMsg("Comment posted!");
      setTimeout(() => setSuccessMsg(""), 3000);
    }
  }

  // Top-level submit
  async function handleCommentSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;
    if (!user) {
      // Save what they typed, show auth modal
      setPendingComment({ content, parentId: null });
      setShowAuthModal(true);
      return;
    }
    setSubmitting(true);
    await postComment(content, null, user);
    setContent("");
    setSubmitting(false);
  }

  // Reply submit
  async function handleReplySubmit(e: React.FormEvent, parentId: string) {
    e.preventDefault();
    if (!replyContent.trim()) return;
    if (!user) {
      setPendingComment({ content: replyContent, parentId });
      setShowAuthModal(true);
      return;
    }
    setReplySubmitting(true);
    await postComment(replyContent, parentId, user);
    setReplyContent("");
    setReplyingTo(null);
    setReplySubmitting(false);
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
    setUser(null);
  }

  function handleLike() {
    setLiked((l) => !l);
    setLikes((l) => liked ? l - 1 : l + 1);
  }

  function toggleCollapse(id: string) {
    setCollapsedThreads((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function displayName(comment: Comment) {
    if (comment.guest_name) return comment.guest_name;
    if (comment.user_id) return "Member";
    return "Anonymous";
  }

  const topLevel = comments.filter((c) => !c.parent_id);
  const getReplies = (parentId: string) => comments.filter((c) => c.parent_id === parentId);
  const userName = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Member";

  return (
    <>
      {showAuthModal && (
        <AuthModal
          onClose={() => { setShowAuthModal(false); setPendingComment(null); }}
          onSuccess={handleAuthSuccess}
        />
      )}

      <div className="mt-16 border-t border-navy/10 pt-12">

        {/* ── Like Bar ── */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-6">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2.5 px-5 py-2.5 rounded-full border transition-all text-sm font-semibold ${
                liked
                  ? "bg-red-50 border-red-200 text-red-500"
                  : "bg-white border-navy/10 text-navy/40 hover:border-red-200 hover:text-red-400"
              }`}
            >
              <Heart size={16} className={`transition-all ${liked ? "fill-red-500 text-red-500 scale-110" : ""}`} />
              <span>{likes}</span>
              <span className="text-xs font-mono opacity-60">{liked ? "Liked" : "Like this post"}</span>
            </button>
            <div className="flex items-center gap-2 text-navy/30 text-sm font-mono">
              <MessageSquare size={15} />
              <span>{comments.length} {comments.length === 1 ? "comment" : "comments"}</span>
            </div>
          </div>

          {/* Auth status */}
          {authChecked && user && (
            <div className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold ${getAvatarColor(userName)}`}>
                {getInitials(userName)}
              </div>
              <span className="text-xs text-navy/40 font-mono">{userName}</span>
              <button
                onClick={handleSignOut}
                className="text-navy/20 hover:text-red-400 transition-colors ml-1"
                title="Sign out"
              >
                <LogOut size={13} />
              </button>
            </div>
          )}

          {authChecked && !user && (
            <button
              onClick={() => setShowAuthModal(true)}
              className="text-xs font-mono text-gold/70 hover:text-gold border border-gold/20 hover:border-gold/40 px-3 py-1.5 rounded-lg transition-all"
            >
              Sign in to comment
            </button>
          )}
        </div>

        {/* ── Comments ── */}
        <div className="mb-10">
          <h3 className="font-display text-2xl font-bold text-navy mb-6">
            Discussion ({comments.length})
          </h3>

          {topLevel.length === 0 && (
            <p className="text-navy/30 text-sm font-mono py-6 text-center border border-dashed border-navy/10 rounded-lg">
              No comments yet. Be the first to start the discussion.
            </p>
          )}

          {topLevel.map((comment) => {
            const replies = getReplies(comment.id);
            const isCollapsed = collapsedThreads.has(comment.id);
            const cName = displayName(comment);

            return (
              <div key={comment.id} className="group">
                <div className="flex gap-3 py-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${getAvatarColor(cName)}`}>
                    {getInitials(cName)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-sm font-bold text-navy">{cName}</span>
                      <span className="text-xs text-navy/30 font-mono">{timeAgo(comment.created_at)}</span>
                    </div>
                    <p className="text-navy/70 text-sm leading-relaxed">{comment.content}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <button
                        onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                        className="text-xs text-navy/30 hover:text-gold font-mono transition-colors flex items-center gap-1"
                      >
                        <CornerDownRight size={11} /> Reply
                      </button>
                      {replies.length > 0 && (
                        <button
                          onClick={() => toggleCollapse(comment.id)}
                          className="text-xs text-navy/30 hover:text-navy font-mono transition-colors flex items-center gap-1"
                        >
                          {isCollapsed ? <ChevronDown size={11} /> : <ChevronUp size={11} />}
                          {isCollapsed ? `Show ${replies.length} ${replies.length === 1 ? "reply" : "replies"}` : "Hide replies"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Replies */}
                {!isCollapsed && replies.length > 0 && (
                  <div className="ml-11 border-l-2 border-navy/5 pl-4">
                    {replies.map((reply) => {
                      const rName = displayName(reply);
                      return (
                        <div key={reply.id} className="flex gap-3 py-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${getAvatarColor(rName)}`}>
                            {getInitials(rName)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-baseline gap-2 mb-1">
                              <span className="text-xs font-bold text-navy">{rName}</span>
                              <span className="text-[10px] text-navy/30 font-mono">{timeAgo(reply.created_at)}</span>
                            </div>
                            <p className="text-navy/60 text-sm leading-relaxed">{reply.content}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Reply form */}
                {replyingTo === comment.id && (
                  <form
                    onSubmit={(e) => handleReplySubmit(e, comment.id)}
                    className="ml-11 mb-3 bg-navy/[0.02] border border-navy/8 rounded-xl p-4"
                  >
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder={user ? `Reply to ${cName}...` : "Sign in to reply..."}
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
                        required
                        className="flex-1 bg-white border border-navy/10 rounded-lg px-3 py-2 text-xs text-navy placeholder-navy/30 focus:outline-none focus:border-gold/50 transition-all"
                      />
                      <button
                        type="submit"
                        disabled={replySubmitting}
                        className="bg-gold text-navy px-3 py-2 rounded-lg text-xs font-bold hover:bg-gold/90 transition-all disabled:opacity-50 flex items-center gap-1"
                      >
                        <Send size={11} />
                        {replySubmitting ? "..." : user ? "Reply" : "Sign in"}
                      </button>
                    </div>
                  </form>
                )}

                <div className="border-b border-navy/[0.06]" />
              </div>
            );
          })}
        </div>

        {/* ── Comment Form ── */}
        <div className="bg-navy/[0.02] border border-navy/8 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-display text-lg font-bold text-navy">Leave a Comment</h4>
            {!user && authChecked && (
              <span className="text-[10px] font-mono text-navy/30">
                You'll be asked to sign in
              </span>
            )}
          </div>

          {successMsg && (
            <div className="mb-4 text-xs text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2 font-mono">
              ✓ {successMsg}
            </div>
          )}

          <form onSubmit={handleCommentSubmit} className="space-y-3">
            {/* Show who's commenting if logged in */}
            {user && (
              <div className="flex items-center gap-2 px-1">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${getAvatarColor(userName)}`}>
                  {getInitials(userName)}
                </div>
                <span className="text-xs text-navy/50 font-mono">Commenting as <strong className="text-navy/70">{userName}</strong></span>
              </div>
            )}

            <textarea
              placeholder={user ? "Share your thoughts, questions, or insights..." : "Write your comment — you'll sign in to post it..."}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              rows={4}
              className="w-full bg-white border border-navy/10 rounded-xl px-4 py-3 text-sm text-navy placeholder-navy/30 focus:outline-none focus:border-gold/50 transition-all resize-none"
            />
            <div className="flex items-center justify-between">
              <p className="text-xs text-navy/25 font-mono">
                Be respectful. Comments are visible to all readers.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center gap-2 bg-gold hover:bg-gold/90 text-navy font-bold px-6 py-2.5 rounded-xl text-sm transition-all disabled:opacity-50"
              >
                <Send size={13} />
                {submitting ? "Posting..." : user ? "Post Comment" : "Continue to Sign In"}
              </button>
            </div>
          </form>
        </div>

      </div>
    </>
  );
}