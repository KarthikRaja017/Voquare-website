import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { syncDemoAndNotify } from "@/lib/sheets-and-notify";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type DemoRequest = {
  name: string;
  clinicName: string;
  contact: string;
  doctors: string;
  createdAt: string;
};

async function loadRequests(file: string): Promise<DemoRequest[]> {
  try {
    const raw = await fs.readFile(file, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const rec = (body ?? {}) as Record<string, unknown>;
  const name = String(rec.name ?? "").trim();
  const clinicName = String(rec.clinicName ?? "").trim();
  const contact = String(rec.contact ?? "").trim().toLowerCase();
  const doctors = String(rec.doctors ?? "").trim();

  if (name.length < 2) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (clinicName.length < 2) {
    return NextResponse.json({ error: "Please enter your clinic name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(contact) && !/^[6-9]\d{9}$/.test(contact.replace(/[\s+()-]/g, "").replace(/^91/, ""))) {
    return NextResponse.json(
      { error: "Please enter a valid email address or a 10-digit Indian mobile number." },
      { status: 400 },
    );
  }
  const doctorCount = Number(doctors);
  const rangeOk = ["1", "2–3", "4–10", "11+"].includes(doctors);
  if (!doctors || (!rangeOk && (!Number.isInteger(doctorCount) || doctorCount < 1 || doctorCount > 500))) {
    return NextResponse.json({ error: "Please choose the number of doctors." }, { status: 400 });
  }

  const file = path.join(process.cwd(), "data", "demo-requests.json");
  const requests = await loadRequests(file);
  const existing = requests.find(
    (r) => r.contact === contact && r.clinicName.toLowerCase() === clinicName.toLowerCase(),
  );
  if (existing) {
    return NextResponse.json(
      { ok: true, message: "We've already got your demo request for this clinic - we'll be in touch soon." },
      { status: 200 },
    );
  }

  const submission: DemoRequest = {
    name,
    clinicName,
    contact,
    doctors,
    createdAt: new Date().toISOString(),
  };

  let savedLocally = false;
  try {
    requests.push(submission);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(requests, null, 2) + "\n", "utf-8");
    savedLocally = true;
  } catch (err) {
    console.warn("[voquare/demo] local file persistence skipped:", err);
  }

  const integration = await syncDemoAndNotify(submission);
  if (!savedLocally && !integration.sheetSynced) {
    return NextResponse.json(
      { error: "Unable to save your demo request right now. Please try again." },
      { status: 500 },
    );
  }

  return NextResponse.json(
    { ok: true, message: "Demo request received. We'll be in touch soon to schedule your walkthrough." },
    { status: 201 },
  );
}
