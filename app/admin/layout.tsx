// app/admin/layout.tsx  ← SERVER COMPONENT (no "use client")
import type { Metadata, Viewport } from "next";
import AdminLayoutClient from "./AdminLayoutClient";

export const metadata: Metadata = {
  title: "Command HQ | Amani Elite Consulting",
  description: "Admin dashboard",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminLayoutClient>{children}</AdminLayoutClient>;
}