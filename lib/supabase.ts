import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// SINGLETON PATTERN: Use a global variable to store the client
// This prevents the "Multiple GoTrueClient instances" warning
let supabaseInstance: ReturnType<typeof createClient> | null = null;

export const supabase = (() => {
  if (typeof window === "undefined") {
    return createClient(supabaseUrl, supabaseAnonKey);
  }

  if (!supabaseInstance) {
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storageKey: 'amani-consulting-auth' // Unique key helps prevent collisions
      }
    });
  }
  return supabaseInstance;
})();


// ─── Comments ─────────────────────────────────────────────────────────────────

export async function getCommentsByPost(postId: string) {
  return supabase
    .from("comments")
    .select("id, post_id, parent_id, content, user_id, guest_name, created_at")
    .eq("post_id", postId)
    .eq("is_approved", true)
    .order("created_at", { ascending: true });
}

export async function createComment(data: {
  post_id: string;
  content: string;
  parent_id?: string | null;
  user_id?: string | null;
  guest_name?: string | null;
}) {
  return supabase.from("comments").insert([data]);
}


// ─── Likes ────────────────────────────────────────────────────────────────────

export async function getPostLikesCount(postId: string) {
  return supabase
    .from("post_likes")
    .select("id", { count: "exact" })
    .eq("post_id", postId);
}

export async function togglePostLike(postId: string, userId: string) {
  // Check if already liked
  const { data: existing } = await supabase
    .from("post_likes")
    .select("id")
    .eq("post_id", postId)
    .eq("user_id", userId)
    .single();

  if (existing) {
    return supabase.from("post_likes").delete().eq("id", existing.id);
  } else {
    return supabase.from("post_likes").insert([{ post_id: postId, user_id: userId }]);
  }
}

// ─── Views ────────────────────────────────────────────────────────────────────

export async function trackPostView(postId: string) {
  return supabase.from("post_views").insert([{ post_id: postId }]);
}


// Admin client - Only initializes with Service Key on the SERVER
export const supabaseAdmin = typeof window === "undefined"
  ? createClient(supabaseUrl, process.env.SUPABASE_SERVICE_ROLE_KEY || supabaseAnonKey)
  : supabase;

// --- Updated Data Functions using the correct client ---

export async function getAllPosts() {
  // Use 'supabase' so RLS can identify your admin session
  return supabaseAdmin.from("blog_posts").select("*").order("created_at", { ascending: false });
}

export async function getDashboardStats() {
  // Stats usually need full table access, so we keep this for server-side calls
  const [bookings, messages, leads, posts, products, orders] = await Promise.all([
    supabaseAdmin.from("bookings").select("id, status, created_at"),
    supabaseAdmin.from("messages").select("id, is_read, created_at"),
    supabaseAdmin.from("leads").select("id, created_at"),
    supabaseAdmin.from("blog_posts").select("id, is_published, created_at"),
    supabaseAdmin.from("products").select("id, is_published, created_at"),
    supabaseAdmin.from("product_orders").select("id, status, amount, created_at"),
  ]);


  

  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  // Calculate stats
  const bookingsData = bookings.data || [];
  const messagesData = messages.data || [];
  const leadsData = leads.data || [];
  const postsData = posts.data || [];
  const productsData = products.data || [];
  const ordersData = orders.data || [];

  const newBookingsThisWeek = bookingsData.filter(b => new Date(b.created_at) > weekAgo).length;
  const totalMessages = messagesData.length;
  const newLeadsThisWeek = leadsData.filter(l => new Date(l.created_at) > weekAgo).length;
  const publishedPosts = postsData.filter(p => p.is_published).length;
  const totalPosts = postsData.length;
  const publishedProducts = productsData.filter(p => p.is_published).length;
  const totalProducts = productsData.length;
  const totalOrders = ordersData.length;
  const pendingOrders = ordersData.filter(o => o.status === "pending").length;
  const paidRevenue = ordersData.filter(o => o.status === "paid").reduce((sum, o) => sum + (o.amount || 0), 0);

  return {
    totalBookings: bookingsData.length,
    pendingBookings: bookingsData.filter((b) => b.status === "pending").length,
    newBookingsThisWeek,
    unreadMessages: messagesData.filter((m) => !m.is_read).length,
    totalMessages,
    totalLeads: leadsData.length,
    newLeadsThisWeek,
    publishedPosts,
    totalPosts,
    publishedProducts,
    totalProducts,
    totalOrders,
    pendingOrders,
    totalRevenue: paidRevenue,
  };
}

// ... (Keep your other interfaces and functions here)
// ─── Types ────────────────────────────────────────────────────────────────────

export interface Booking {
  id?: string;
  full_name: string;
  email: string;
  phone: string;
  business_name?: string;
  business_stage?: string;
  challenge?: string;
  referral?: string;
  status?: string;
  notes?: string;
  created_at?: string;
}

export interface Message {
  id?: string;
  full_name: string;
  email: string;
  subject?: string;
  message: string;
  is_read?: boolean;
  created_at?: string;
}

export interface Lead {
  id?: string;
  full_name: string;
  email: string;
  source?: string;
  created_at?: string;
}

export interface BlogPost {
  id?: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  cover_image?: string;
  category?: string;
  read_time?: number;
  is_published?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Testimonial {
  id?: string;
  client_name: string;
  business?: string;
  quote: string;
  rating?: number;
  image_url?: string;
  is_featured?: boolean;
  is_active?: boolean;
  created_at?: string;
}

export interface CaseStudy {
  id?: string;
  client_name: string;
  industry?: string;
  challenge?: string;
  solution?: string;
  result_revenue?: string;
  result_growth?: string;
  result_time?: string;
  quote?: string;
  is_featured?: boolean;
  created_at?: string;
}

export interface Product {
  id?: string;
  title: string;
  slug: string;
  description?: string;
  long_description?: string;
  price: number;
  currency?: string;
  type?: string;
  cover_image?: string;
  file_url?: string;
  external_url?: string;
  whatsapp_order?: boolean;
  is_published?: boolean;
  is_featured?: boolean;
  features?: string[];
  created_at?: string;
  updated_at?: string;
}

export interface ProductOrder {
  id?: string;
  product_id?: string;
  product_title?: string;
  buyer_name: string;
  buyer_email: string;
  buyer_phone?: string;
  amount?: number;
  payment_method?: string;
  status?: string;
  notes?: string;
  created_at?: string;
}

export interface Setting { key: string; value: string; }

// ─── Bookings ────────────────────────────────────────────────────────────────

export async function createBooking(data: Booking) {
  return supabase.from("bookings").insert([data]);
}

export async function getBookings() {
  return supabaseAdmin.from("bookings").select("*").order("created_at", { ascending: false });
}

export async function updateBookingStatus(id: string, status: string, notes?: string) {
  return supabaseAdmin.from("bookings").update({ status, notes }).eq("id", id);
}

// ─── Messages ────────────────────────────────────────────────────────────────

export async function createMessage(data: Message) {
  return supabase.from("messages").insert([data]);
}

export async function getMessages() {
  return supabaseAdmin.from("messages").select("*").order("created_at", { ascending: false });
}

export async function markMessageRead(id: string) {
  return supabaseAdmin.from("messages").update({ is_read: true }).eq("id", id);
}

// ─── Leads ───────────────────────────────────────────────────────────────────

export async function createLead(data: Lead) {
  return supabase.from("leads").insert([data]);
}

export async function getLeads() {
  return supabaseAdmin.from("leads").select("*").order("created_at", { ascending: false });
}

// ─── Blog ────────────────────────────────────────────────────────────────────

export async function getPublishedPosts() {
  return supabase.from("blog_posts").select("*").eq("is_published", true).order("created_at", { ascending: false });
}

export async function getPostBySlug(slug: string) {
  return supabase.from("blog_posts").select("*").eq("slug", slug).eq("is_published", true).single();
}


export async function createPost(data: Partial<BlogPost>) {
  return supabaseAdmin.from("blog_posts").insert([{ ...data, updated_at: new Date().toISOString() }]);
}

export async function updatePost(id: string, data: Partial<BlogPost>) {
  return supabaseAdmin.from("blog_posts").update({ ...data, updated_at: new Date().toISOString() }).eq("id", id);
}

export async function deletePost(id: string) {
  return supabaseAdmin.from("blog_posts").delete().eq("id", id);
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

export async function getActiveTestimonials() {
  return supabase.from("testimonials").select("*").eq("is_active", true).order("is_featured", { ascending: false });
}

export async function getAllTestimonials() {
  return supabaseAdmin.from("testimonials").select("*").order("created_at", { ascending: false });
}

export async function createTestimonial(data: Partial<Testimonial>) {
  return supabaseAdmin.from("testimonials").insert([data]);
}

export async function updateTestimonial(id: string, data: Partial<Testimonial>) {
  return supabaseAdmin.from("testimonials").update(data).eq("id", id);
}

export async function deleteTestimonial(id: string) {
  return supabaseAdmin.from("testimonials").delete().eq("id", id);
}

// ─── Case Studies ─────────────────────────────────────────────────────────────

export async function getCaseStudies() {
  return supabase.from("case_studies").select("*").order("is_featured", { ascending: false });
}

export async function getAllCaseStudies() {
  return supabaseAdmin.from("case_studies").select("*").order("created_at", { ascending: false });
}

// Use 'supabase' instead of 'supabaseAdmin' for browser-side Admin actions
export async function createCaseStudy(data: Partial<CaseStudy>) {
  // This client sends your login cookie/token automatically
  return supabase.from("case_studies").insert([data]);
}

export async function updateCaseStudy(id: string, data: Partial<CaseStudy>) {
  return supabase.from("case_studies").update(data).eq("id", id);
}

export async function deleteCaseStudy(id: string) {
  return supabase.from("case_studies").delete().eq("id", id);
}

// ─── Settings ─────────────────────────────────────────────────────────────────

export async function getSettings(): Promise<Record<string, string>> {
  const { data } = await supabase.from("settings").select("*");
  const map: Record<string, string> = {};
  data?.forEach((s: Setting) => { map[s.key] = s.value; });
  return map;
}

export async function updateSetting(key: string, value: string) {
  return supabaseAdmin.from("settings").upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: "key" });
}

// ─── Products ─────────────────────────────────────────────────────────────────

export async function getPublishedProducts() {
  return supabase.from("products").select("*").eq("is_published", true).order("is_featured", { ascending: false });
}

export async function getProductBySlug(slug: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error("Supabase error:", error.message);
    return null; 
  }

  // 'data' is where your title, slug, etc., actually live
  return data; 
}

export async function getProductById(id: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data;
}
export async function getAllProducts() {
  return supabaseAdmin.from("products").select("*").order("created_at", { ascending: false });
}

export async function createProduct(data: Partial<Product>) {
  return supabaseAdmin.from("products").insert([{ ...data, updated_at: new Date().toISOString() }]);
}

export async function updateProduct(id: string, data: Partial<Product>) {
  return supabaseAdmin.from("products").update({ ...data, updated_at: new Date().toISOString() }).eq("id", id);
}

export async function deleteProduct(id: string) {
  return supabaseAdmin.from("products").delete().eq("id", id);
}

// ─── Product Orders ───────────────────────────────────────────────────────────

export async function createProductOrder(data: ProductOrder) {
  return supabase.from("product_orders").insert([data]);
}

export async function getProductOrders() {
  return supabaseAdmin.from("product_orders").select("*").order("created_at", { ascending: false });
}

export async function updateOrderStatus(id: string, status: string) {
  return supabaseAdmin.from("product_orders").update({ status }).eq("id", id);
}

// ─── Dashboard Stats ──────────────────────────────────────────────────────────

