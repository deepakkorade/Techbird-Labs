"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Download, Loader2, Lock, LogOut, MessageCircle, RefreshCw, Search, Save } from "lucide-react";
import { LEAD_STATUSES, type LeadRecord, type LeadStatus } from "@/lib/types";

interface AdminDashboardClientProps {
  initialAuthed: boolean;
}

export function AdminDashboardClient({ initialAuthed }: AdminDashboardClientProps) {
  const [authed, setAuthed] = useState(initialAuthed);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [dbDriver, setDbDriver] = useState("local");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [editingNotes, setEditingNotes] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const fetchLeads = useCallback(async (status: string) => {
    setLoadingLeads(true);
    try {
      const res = await fetch(`/api/admin/leads?status=${encodeURIComponent(status)}`);
      if (res.status === 401) {
        setAuthed(false);
        return;
      }
      const data = await res.json();
      setLeads(data.leads || []);
      setDbDriver(data.dbDriver || "local");
      const notesMap: Record<string, string> = {};
      for (const l of data.leads || []) {
        notesMap[l.id] = l.notes || "";
      }
      setEditingNotes(notesMap);
    } finally {
      setLoadingLeads(false);
    }
  }, []);

  useEffect(() => {
    if (!authed) return;
    let cancelled = false;
    fetch(`/api/admin/leads?status=${encodeURIComponent(statusFilter)}`)
      .then(async (res) => {
        if (cancelled) return;
        if (res.status === 401) {
          setAuthed(false);
          return;
        }
        const data = await res.json();
        if (cancelled) return;
        setLeads(data.leads || []);
        setDbDriver(data.dbDriver || "local");
        const notesMap: Record<string, string> = {};
        for (const l of data.leads || []) {
          notesMap[l.id] = l.notes || "";
        }
        setEditingNotes(notesMap);
      })
      .finally(() => {
        if (!cancelled) setLoadingLeads(false);
      });
    return () => {
      cancelled = true;
    };
  }, [authed, statusFilter]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json();
        setAuthError(data.error || "Invalid password.");
      } else {
        setPassword("");
        setAuthed(true);
      }
    } catch {
      setAuthError("Unable to log in right now.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthed(false);
    setLeads([]);
  };

  const handleStatusChange = async (id: string, status: LeadStatus) => {
    setSavingId(id);
    try {
      const res = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveNotes = async (id: string) => {
    setSavingId(id);
    try {
      const notes = editingNotes[id] ?? "";
      const res = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, notes }),
      });
      if (res.ok) {
        setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, notes } : l)));
      }
    } finally {
      setSavingId(null);
    }
  };

  if (!authed) {
    return (
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-md px-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white">
              <Lock className="h-6 w-6 text-orange-soft" aria-hidden="true" />
            </div>
            <h1 className="mt-4 font-heading text-2xl font-bold text-navy">
              Techbird Labs Lead Admin
            </h1>
            <p className="mt-1 text-sm text-muted">
              Enter your admin password (configured via{" "}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">ADMIN_PASSWORD</code>)
              to view and manage leads.
            </p>

            {authError ? (
              <p role="alert" className="mt-4 rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                {authError}
              </p>
            ) : null}

            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div>
                <label htmlFor="admin-password" className="block text-xs font-semibold text-navy">
                  Admin Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-navy focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={authLoading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-dark disabled:opacity-60 cursor-pointer"
              >
                {authLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                <span>Sign In to Dashboard</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  const filteredLeads = leads.filter((lead) => {
    if (typeFilter !== "All" && lead.type !== typeFilter) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      lead.name.toLowerCase().includes(q) ||
      lead.phone.toLowerCase().includes(q) ||
      (lead.businessType || "").toLowerCase().includes(q) ||
      (lead.email || "").toLowerCase().includes(q) ||
      (lead.sourcePage || "").toLowerCase().includes(q)
    );
  });

  const newCount = leads.filter((l) => l.status === "New").length;
  const quotedCount = leads.filter((l) => l.status === "Quoted").length;
  const wonCount = leads.filter((l) => l.status === "Won").length;
  const demoCount = leads.filter((l) => l.type === "demo").length;

  const buildWhatsAppReplyHref = (lead: LeadRecord) => {
    const rawDigits = lead.phone.replace(/[^0-9]/g, "");
    const phoneDigits = rawDigits.length === 10 ? `91${rawDigits}` : rawDigits;
    const topic = lead.businessType || lead.services?.[0] || "your business requirement";
    const text = encodeURIComponent(
      `Hello ${lead.name}, thank you for contacting Techbird Labs (Pune/PCMC) regarding ${topic}. How may we help you with a free sample or call?`
    );
    return `https://wa.me/${phoneDigits}?text=${text}`;
  };

  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy p-6 text-white">
          <div>
            <h1 className="font-heading text-2xl font-bold">Leads &amp; Demo Bookings</h1>
            <p className="mt-1 text-xs text-beige">
              Active Storage Driver: <strong className="uppercase">{dbDriver}</strong> • Showing{" "}
              {filteredLeads.length} lead(s)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchLeads(statusFilter)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Refresh</span>
            </button>

            <a
              href={`/api/admin/leads?status=${encodeURIComponent(statusFilter)}&format=csv`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-orange-cta px-4 py-2 text-xs font-semibold text-white hover:bg-orange-hover"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export CSV</span>
            </a>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Pipeline KPI Summary */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {[
            { label: "Loaded Leads", value: leads.length, tone: "bg-white text-navy" },
            { label: "New (Needs Reply)", value: newCount, tone: "bg-orange-50 text-orange-cta border-orange-200" },
            { label: "Quoted", value: quotedCount, tone: "bg-white text-navy" },
            { label: "Won", value: wonCount, tone: "bg-emerald-50 text-emerald-800 border-emerald-200" },
            { label: "Demo Requests", value: demoCount, tone: "bg-beige-light text-navy border-beige" },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`rounded-2xl border border-slate-200 p-4 shadow-2xs ${stat.tone}`}
            >
              <p className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                {stat.label}
              </p>
              <p className="mt-1 font-heading text-2xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-1.5">
              {["All", ...LEAD_STATUSES].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    statusFilter === st
                      ? "bg-navy text-white"
                      : "bg-slate-100 text-ink hover:bg-beige-light"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <select
              aria-label="Filter by lead type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-navy"
            >
              <option value="All">All Types</option>
              <option value="quote">Quote / Callback</option>
              <option value="demo">Demo Bookings</option>
              <option value="brochure">PDF Downloads</option>
            </select>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, phone, business..."
              className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-xs focus:border-navy focus:outline-none"
            />
          </div>
        </div>

        {/* Leads List */}
        {loadingLeads ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-muted">
            Loading leads...
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-muted">
            No leads found for this filter yet. Submit a test enquiry on{" "}
            <a href="/contact" className="font-semibold text-orange-cta underline">
              /contact
            </a>{" "}
            to see it appear here.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredLeads.map((lead) => (
              <article
                key={lead.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-beige px-2.5 py-0.5 text-[11px] font-bold uppercase text-navy">
                        {lead.type}
                      </span>
                      <span className="text-xs text-muted">
                        {new Date(lead.createdAt).toLocaleString("en-IN", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </span>
                    </div>
                    <h2 className="mt-1.5 font-heading text-lg font-bold text-navy">
                      {lead.name} •{" "}
                      <a
                        href={`tel:${lead.phone}`}
                        className="text-orange-cta hover:underline"
                      >
                        {lead.phone}
                      </a>
                    </h2>
                    <p className="text-xs text-muted">
                      {lead.email || "No email"} • {lead.businessType || "Business type not specified"}
                      {lead.budgetRange ? ` • Budget: ${lead.budgetRange}` : ""}
                      {lead.sourcePage ? ` • Source: ${lead.sourcePage}` : ""}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={buildWhatsAppReplyHref(lead)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B6E5C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#075E54]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp Reply</span>
                    </a>
                    <label htmlFor={`status-${lead.id}`} className="text-xs font-semibold text-muted">
                      Status:
                    </label>
                    <select
                      id={`status-${lead.id}`}
                      value={lead.status}
                      disabled={savingId === lead.id}
                      onChange={(e) =>
                        handleStatusChange(lead.id, e.target.value as LeadStatus)
                      }
                      className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy"
                    >
                      {LEAD_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {lead.services && lead.services.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {lead.services.map((srv) => (
                      <span
                        key={srv}
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-ink"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>
                ) : null}

                {lead.preferredDate ? (
                  <p className="rounded-xl bg-beige-light px-3.5 py-2 text-xs font-semibold text-navy">
                    Requested Demo Slot: {lead.preferredDate} ({lead.preferredSlot})
                  </p>
                ) : null}

                {lead.message ? (
                  <p className="rounded-xl bg-slate-50 p-3.5 text-sm text-ink whitespace-pre-line">
                    {lead.message}
                  </p>
                ) : null}

                {lead.attachmentName ? (
                  <p className="text-xs text-muted">
                    Attached file: <strong>{lead.attachmentName}</strong>
                  </p>
                ) : null}

                {/* Internal follow-up notes */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center border-t border-slate-100 pt-3">
                  <input
                    type="text"
                    value={editingNotes[lead.id] ?? ""}
                    onChange={(e) =>
                      setEditingNotes((prev) => ({
                        ...prev,
                        [lead.id]: e.target.value,
                      }))
                    }
                    placeholder="Add internal follow-up note (e.g. Sent sample prototype link on WhatsApp)..."
                    className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs text-ink focus:border-navy focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={savingId === lead.id}
                    onClick={() => handleSaveNotes(lead.id)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-navy-dark disabled:opacity-60 cursor-pointer shrink-0"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Save Note</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
