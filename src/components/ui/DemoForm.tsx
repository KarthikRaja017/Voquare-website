"use client";

import { useState } from "react";
import { Button, Input, Select, SelectItem } from "@heroui/react";
import { CalendarCheck, CheckCircle2 } from "lucide-react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[6-9]\d{9}$/;

export default function DemoForm() {
  const [name, setName] = useState("");
  const [clinicName, setClinicName] = useState("");
  const [contact, setContact] = useState("");
  const [doctors, setDoctors] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  function validate(): string | null {
    if (name.trim().length < 2) return "Please enter your name.";
    if (clinicName.trim().length < 2) return "Please enter your clinic name.";
    const c = contact.trim();
    const digits = c.replace(/[\s+()-]/g, "").replace(/^91/, "");
    if (!EMAIL_RE.test(c.toLowerCase()) && !PHONE_RE.test(digits)) {
      return "Please enter a valid email address or a 10-digit Indian mobile number.";
    }
    const n = Number(doctors);
    const rangeOk = ["1", "2–3", "4–10", "11+"].includes(doctors);
    if (!doctors || (!rangeOk && (!Number.isInteger(n) || n < 1 || n > 500))) {
      return "Please choose the number of doctors.";
    }
    return null;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const err = validate();
    if (err) {
      setState("error");
      setMessage(err);
      return;
    }
    setState("loading");
    setMessage("");
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), clinicName: clinicName.trim(), contact: contact.trim(), doctors }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setState("success");
      setMessage(data.message || "Demo request received. We'll be in touch soon.");
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (state === "success") {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-teal/25 bg-teal-pale px-5 py-5" role="status">
        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-teal" aria-hidden />
        <div>
          <p className="font-semibold text-ink">Demo request received.</p>
          <p className="text-sm text-muted">{message}</p>
        </div>
      </div>
    );
  }

  const inputCls = {
    inputWrapper: "bg-white border-line",
    label: "text-ink font-medium",
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Your name"
          placeholder="Dr. Ananya Rao"
          value={name}
          onValueChange={(v) => setName(v)}
          isDisabled={state === "loading"}
          variant="bordered"
          radius="lg"
          classNames={inputCls}
          isRequired
        />
        <Input
          label="Clinic name"
          placeholder="Rao Family Clinic"
          value={clinicName}
          onValueChange={(v) => setClinicName(v)}
          isDisabled={state === "loading"}
          variant="bordered"
          radius="lg"
          classNames={inputCls}
          isRequired
        />
      </div>
      <Input
        label="Phone or email"
        placeholder="you@clinic.in or 98765 43210"
        value={contact}
        onValueChange={(v) => setContact(v)}
        isDisabled={state === "loading"}
        variant="bordered"
        radius="lg"
        classNames={inputCls}
        isRequired
      />
      <Select
        label="Number of doctors"
        placeholder="Select"
        selectedKeys={doctors ? [doctors] : []}
        onSelectionChange={(keys) => setDoctors(Array.from(keys)[0] as string)}
        isDisabled={state === "loading"}
        variant="bordered"
        radius="lg"
        classNames={{ trigger: "bg-white border-line", label: "text-ink font-medium" }}
        isRequired
      >
        {["1", "2–3", "4–10", "11+"].map((v) => (
          <SelectItem key={v}>{v}</SelectItem>
        ))}
      </Select>
      {state === "error" && (
        <p className="text-sm font-semibold text-[#b3261e]" role="alert">
          {message}
        </p>
      )}
      <Button
        type="submit"
        color="primary"
        radius="full"
        size="lg"
        isLoading={state === "loading"}
        startContent={state === "loading" ? undefined : <CalendarCheck className="h-5 w-5" aria-hidden />}
        className="font-semibold"
      >
        {state === "loading" ? "Sending…" : "Request a demo"}
      </Button>
      <p className="text-xs text-muted">
        We will only use these details to arrange your demo. No spam, no sharing.
      </p>
    </form>
  );
}
