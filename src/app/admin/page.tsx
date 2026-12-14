import React from "react";
import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/auth";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Lead Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();
  return <AdminDashboardClient initialAuthed={authed} />;
}
