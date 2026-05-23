import { prisma } from "@/lib/prisma";

async function updateBooking(formData: FormData) {
  "use server";
  await prisma.booking.update({ where: { id: String(formData.get("id")) }, data: { status: String(formData.get("status")) as "APPROVED" | "REJECTED" } });
}

async function addBlock(formData: FormData) {
  "use server";
  await prisma.vehicleBlock.create({ data: { vehicleId: String(formData.get("vehicleId")), startDate: new Date(String(formData.get("startDate"))), endDate: new Date(String(formData.get("endDate"))), reason: String(formData.get("reason") || "Manual block") } });
}

export default async function Admin() {
  const [bookings, cars] = await Promise.all([
    prisma.booking.findMany({ include: { user: true, vehicle: true }, orderBy: { createdAt: "desc" } }),
    prisma.vehicle.findMany({ orderBy: { createdAt: "desc" } })
  ]);

  return <div className="container"><h1>Admin Dashboard</h1><h2>Bookings</h2>{bookings.map((b) => <div key={b.id} className="card p16"><p>{b.vehicle.name} | {b.user.name} | {b.startDate.toDateString()} - {b.endDate.toDateString()}</p><p>Status: {b.status} | Payment: {b.paymentStatus} | ${b.totalAmount}</p><form action={updateBooking} className="row"><input type="hidden" name="id" value={b.id} /><button className="btn" name="status" value="APPROVED">Approve</button><button className="btn" name="status" value="REJECTED">Reject</button></form></div>)}
  <h2>Manage Cars</h2>{cars.map((c) => <div className="card p16" key={c.id}><p>{c.name} (${c.pricePerDay}/day)</p></div>)}
  <h2>Block Dates</h2><form action={addBlock} className="row"><select name="vehicleId" className="input">{cars.map((c) => <option value={c.id} key={c.id}>{c.name}</option>)}</select><input name="startDate" type="date" className="input"/><input name="endDate" type="date" className="input"/><input name="reason" placeholder="Reason" className="input"/><button className="btn">Block</button></form>
  </div>;
}
