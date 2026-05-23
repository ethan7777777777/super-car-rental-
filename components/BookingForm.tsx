"use client";
import { useMemo, useState } from "react";

export default function BookingForm({ vehicleId, pricePerDay }: { vehicleId: string; pricePerDay: number }) {
  const [form, setForm] = useState({ startDate: "", endDate: "", name: "", email: "", phone: "", licenseUrl: "", terms: false, paymentMode: "deposit" });
  const [checking, setChecking] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);

  const days = useMemo(() => {
    if (!form.startDate || !form.endDate) return 0;
    const diff = (new Date(form.endDate).getTime() - new Date(form.startDate).getTime()) / 86400000 + 1;
    return Math.max(0, Math.floor(diff));
  }, [form.startDate, form.endDate]);

  const total = days * pricePerDay;

  async function checkAvailability() {
    if (!form.startDate || !form.endDate) return;
    setChecking(true);
    const res = await fetch(`/api/availability?vehicleId=${vehicleId}&startDate=${form.startDate}&endDate=${form.endDate}`);
    const data = await res.json();
    setAvailable(data.available);
    setChecking(false);
  }

  async function bookNow() {
    const res = await fetch("/api/stripe/create-session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ vehicleId, ...form }) });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    else alert(data.error || "Unable to proceed.");
  }

  return <div style={{ display: "grid", gap: 10 }}>
    <div className="row"><input className="input" type="date" onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))} /><input className="input" type="date" onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))} /></div>
    <button className="btn" onClick={checkAvailability} disabled={checking}>{checking ? "Checking..." : "Check Availability"}</button>
    {available === false && <p style={{ color: "#ff8080" }}>Selected dates unavailable.</p>}
    {available === true && <p style={{ color: "#9effa0" }}>Dates available.</p>}
    <input className="input" placeholder="Full name" onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
    <input className="input" placeholder="Email" type="email" onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
    <input className="input" placeholder="Phone" onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
    <input className="input" placeholder="Driver license URL" onChange={(e) => setForm((f) => ({ ...f, licenseUrl: e.target.value }))} />
    <select onChange={(e) => setForm((f) => ({ ...f, paymentMode: e.target.value }))} className="input"><option value="deposit">Pay Deposit (30%)</option><option value="full">Pay Full Amount</option></select>
    <label><input type="checkbox" onChange={(e) => setForm((f) => ({ ...f, terms: e.target.checked }))} /> I agree to rental terms</label>
    <p>Total: ${total} {form.paymentMode === "deposit" ? `(Deposit: $${Math.ceil(total * 0.3)})` : ""}</p>
    <button className="btn" disabled={!available || !form.terms} onClick={bookNow}>Book Now</button>
  </div>;
}
