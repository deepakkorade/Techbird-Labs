import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import type { CreateLeadInput, LeadRecord, LeadStatus } from "./types";

const LOCAL_DB_PATH = path.join(process.cwd(), "data", "local-db.json");
let memoryFallback: LeadRecord[] = [];

function getDriver(): "mysql" | "mongodb" | "local" {
  const driver = (process.env.DB_DRIVER || "").toLowerCase().trim();
  if (driver === "mysql" || (driver === "" && process.env.MYSQL_HOST && process.env.MYSQL_DATABASE)) {
    return "mysql";
  }
  if (driver === "mongodb" || (driver === "" && process.env.MONGODB_URI)) {
    return "mongodb";
  }
  return "local";
}

/* -------------------------------------------------------------------------- */
/* Local JSON File Storage (Zero-config Dev / Fallback)                       */
/* -------------------------------------------------------------------------- */

async function readLocalLeads(): Promise<LeadRecord[]> {
  try {
    const raw = await fs.readFile(LOCAL_DB_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return memoryFallback;
  }
}

async function writeLocalLeads(leads: LeadRecord[]): Promise<void> {
  memoryFallback = leads;
  try {
    await fs.mkdir(path.dirname(LOCAL_DB_PATH), { recursive: true });
    await fs.writeFile(LOCAL_DB_PATH, JSON.stringify(leads, null, 2), "utf-8");
  } catch {
    // On read-only serverless file systems without an external DB, keep in-memory fallback
  }
}

/* -------------------------------------------------------------------------- */
/* MySQL Adapter                                                              */
/* -------------------------------------------------------------------------- */

async function getMysqlPool() {
  const mysql = await import("mysql2/promise");
  return mysql.createPool({
    host: process.env.MYSQL_HOST || "localhost",
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER || "root",
    password: process.env.MYSQL_PASSWORD || "",
    database: process.env.MYSQL_DATABASE || "techbird_labs",
    ssl: process.env.MYSQL_SSL === "true" ? { rejectUnauthorized: false } : undefined,
    waitForConnections: true,
    connectionLimit: 5,
  });
}

function mapMysqlRow(row: Record<string, unknown>): LeadRecord {
  let services: string[] = [];
  if (Array.isArray(row.services)) {
    services = row.services as string[];
  } else if (typeof row.services === "string" && row.services.trim()) {
    try {
      const parsed = JSON.parse(row.services);
      if (Array.isArray(parsed)) services = parsed;
    } catch {
      services = [];
    }
  }

  return {
    id: String(row.id),
    type: (row.type as LeadRecord["type"]) || "quote",
    status: (row.status as LeadStatus) || "New",
    name: String(row.name || ""),
    phone: String(row.phone || ""),
    email: row.email ? String(row.email) : undefined,
    businessType: row.business_type ? String(row.business_type) : undefined,
    services,
    budgetRange: row.budget_range ? String(row.budget_range) : undefined,
    message: row.message ? String(row.message) : undefined,
    attachmentName: row.attachment_name ? String(row.attachment_name) : undefined,
    attachmentSize: typeof row.attachment_size === "number" ? row.attachment_size : undefined,
    preferredDate: row.preferred_date ? String(row.preferred_date) : undefined,
    preferredSlot: row.preferred_slot ? String(row.preferred_slot) : undefined,
    wizardSummary: row.wizard_summary ? String(row.wizard_summary) : undefined,
    sourcePage: row.source_page ? String(row.source_page) : undefined,
    notes: row.notes ? String(row.notes) : undefined,
    createdAt: new Date(String(row.created_at || new Date().toISOString())).toISOString(),
    updatedAt: new Date(String(row.updated_at || new Date().toISOString())).toISOString(),
  };
}

/* -------------------------------------------------------------------------- */
/* MongoDB Adapter                                                            */
/* -------------------------------------------------------------------------- */

async function getMongoCollection() {
  const { MongoClient } = await import("mongodb");
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not configured");
  const globalForMongo = globalThis as unknown as {
    _mongoClientPromise?: Promise<InstanceType<typeof MongoClient>>;
  };
  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri);
    globalForMongo._mongoClientPromise = client.connect();
  }
  const client = await globalForMongo._mongoClientPromise;
  const dbName = process.env.MONGODB_DB || "techbird_labs";
  return client.db(dbName).collection<LeadRecord>("leads");
}

/* -------------------------------------------------------------------------- */
/* Public Data Access API                                                     */
/* -------------------------------------------------------------------------- */

export async function createLead(input: CreateLeadInput): Promise<LeadRecord> {
  const now = new Date().toISOString();
  const record: LeadRecord = {
    id: crypto.randomUUID(),
    type: input.type,
    status: "New",
    name: input.name.trim(),
    phone: input.phone.trim(),
    email: input.email?.trim() || undefined,
    businessType: input.businessType?.trim() || undefined,
    services: input.services || [],
    budgetRange: input.budgetRange?.trim() || undefined,
    message: input.message?.trim() || undefined,
    attachmentName: input.attachmentName || undefined,
    attachmentSize: input.attachmentSize || undefined,
    preferredDate: input.preferredDate || undefined,
    preferredSlot: input.preferredSlot || undefined,
    wizardSummary: input.wizardSummary || undefined,
    sourcePage: input.sourcePage || undefined,
    notes: "",
    createdAt: now,
    updatedAt: now,
  };

  const driver = getDriver();

  if (driver === "mysql") {
    const pool = await getMysqlPool();
    await pool.execute(
      `INSERT INTO leads (
        id, type, status, name, phone, email, business_type, services,
        budget_range, message, attachment_name, attachment_size,
        preferred_date, preferred_slot, wizard_summary, source_page, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        record.id,
        record.type,
        record.status,
        record.name,
        record.phone,
        record.email ?? null,
        record.businessType ?? null,
        JSON.stringify(record.services || []),
        record.budgetRange ?? null,
        record.message ?? null,
        record.attachmentName ?? null,
        record.attachmentSize ?? null,
        record.preferredDate ?? null,
        record.preferredSlot ?? null,
        record.wizardSummary ?? null,
        record.sourcePage ?? null,
        record.notes ?? null,
      ]
    );
    await pool.end();
    return record;
  }

  if (driver === "mongodb") {
    const col = await getMongoCollection();
    await col.insertOne(record);
    return record;
  }

  const leads = await readLocalLeads();
  leads.unshift(record);
  await writeLocalLeads(leads);
  return record;
}

export async function listLeads(filterStatus?: string): Promise<LeadRecord[]> {
  const driver = getDriver();

  if (driver === "mysql") {
    const pool = await getMysqlPool();
    const hasFilter = filterStatus && filterStatus !== "All";
    const [rows] = hasFilter
      ? await pool.execute(
          "SELECT * FROM leads WHERE status = ? ORDER BY created_at DESC",
          [filterStatus]
        )
      : await pool.execute("SELECT * FROM leads ORDER BY created_at DESC");
    await pool.end();
    return (rows as Record<string, unknown>[]).map(mapMysqlRow);
  }

  if (driver === "mongodb") {
    const col = await getMongoCollection();
    const query =
      filterStatus && filterStatus !== "All" ? { status: filterStatus as LeadStatus } : {};
    const docs = await col.find(query).sort({ createdAt: -1 }).toArray();
    return docs.map((doc) => ({
      ...doc,
      _id: undefined,
    })) as unknown as LeadRecord[];
  }

  const leads = await readLocalLeads();
  const sorted = [...leads].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  if (filterStatus && filterStatus !== "All") {
    return sorted.filter((l) => l.status === filterStatus);
  }
  return sorted;
}

export async function updateLead(
  id: string,
  updates: { status?: LeadStatus; notes?: string }
): Promise<LeadRecord | null> {
  const now = new Date().toISOString();
  const driver = getDriver();

  if (driver === "mysql") {
    const pool = await getMysqlPool();
    const fields: string[] = [];
    const values: (string | number | null)[] = [];
    if (updates.status) {
      fields.push("status = ?");
      values.push(updates.status);
    }
    if (typeof updates.notes === "string") {
      fields.push("notes = ?");
      values.push(updates.notes);
    }
    if (fields.length === 0) {
      await pool.end();
      return null;
    }
    values.push(id);
    await pool.execute(`UPDATE leads SET ${fields.join(", ")} WHERE id = ?`, values);
    const [rows] = await pool.execute("SELECT * FROM leads WHERE id = ?", [id]);
    await pool.end();
    const list = rows as Record<string, unknown>[];
    return list[0] ? mapMysqlRow(list[0]) : null;
  }

  if (driver === "mongodb") {
    const col = await getMongoCollection();
    const setObj: Partial<LeadRecord> = { updatedAt: now };
    if (updates.status) setObj.status = updates.status;
    if (typeof updates.notes === "string") setObj.notes = updates.notes;
    const res = await col.findOneAndUpdate(
      { id },
      { $set: setObj },
      { returnDocument: "after" }
    );
    return res ? ({ ...res, _id: undefined } as unknown as LeadRecord) : null;
  }

  const leads = await readLocalLeads();
  const idx = leads.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  leads[idx] = {
    ...leads[idx],
    ...(updates.status ? { status: updates.status } : {}),
    ...(typeof updates.notes === "string" ? { notes: updates.notes } : {}),
    updatedAt: now,
  };
  await writeLocalLeads(leads);
  return leads[idx];
}

export function getActiveDbDriverName(): string {
  return getDriver();
}
