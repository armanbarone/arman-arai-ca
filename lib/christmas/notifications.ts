import "server-only";
import { BUSINESS } from "@/lib/portal/business";
import { sendEmail } from "@/lib/portal/email";
import { awaitingSchedule, type Slot } from "./inventory";
import { inventoryStore, updateSlot } from "./store";
import { bookingPaymentSummary } from "./payment-plan";
import { bookingEmails, balanceReceiptEmail, scheduleConfirmationEmail } from "./email-messages";
export { bookingEmails } from "./email-messages";

export function calendarAttachment(slot: Slot) {
  const r = slot.reservation!, minutes = r.packageSnapshot?.minutes ?? 45;
  const start = new Date(`${slot.date}T${slot.time}:00-08:00`), end = new Date(start.getTime() + minutes * 60000);
  const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const safe = (t: string) => t.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/;/g, "\\;").replace(/,/g, "\\,");
  return Buffer.from(["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Arman Arai//Christmas Sessions//EN", "BEGIN:VEVENT", `UID:${r.id}@armanarai.ca`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`, "SUMMARY:Christmas with Santa - Arman Arai", `LOCATION:${safe(r.bookingDetails.studioAddress + ", " + r.bookingDetails.postalCode)}`, `DESCRIPTION:${safe(r.bookingDetails.arrivalNotes + "\n" + BUSINESS.email)}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n"));
}

export async function sendBookingNotifications(slotId: string) {
  let slot = (await inventoryStore.read(slotId))?.data, r = slot?.reservation;
  if (!slot || !r || r.status !== "paid" || r.emailsSent) return;
  const messages = bookingEmails(slot), reservationId = r.id, email = r.email;
  async function clientEmails() {
    if (!r!.welcomeSentAt) {
      await sendEmail({ to: email, ...messages.welcome, attachments: awaitingSchedule(slot!) ? undefined : [{ filename: "Christmas-session.ics", content: calendarAttachment(slot!) }], idempotencyKey: `christmas-welcome-v2-${reservationId}` });
      await updateSlot(slotId, s => { if (s.reservation?.id === reservationId) s.reservation.welcomeSentAt = Date.now(); });
    }
    const current = (await inventoryStore.read(slotId))?.data.reservation;
    if (current?.id === reservationId && !current.questionnaireSentAt) {
      await sendEmail({ to: email, ...messages.survey, idempotencyKey: `christmas-questionnaire-v1-${reservationId}` });
      await updateSlot(slotId, s => { if (s.reservation?.id === reservationId) s.reservation.questionnaireSentAt = Date.now(); });
    }
  }
  async function studioEmail() {
    if (r!.studioSentAt) return;
    await sendEmail({ to: BUSINESS.email, ...messages.studio, idempotencyKey: `christmas-studio-v2-${reservationId}` });
    await updateSlot(slotId, s => { if (s.reservation?.id === reservationId) s.reservation.studioSentAt = Date.now(); });
  }
  const results = await Promise.allSettled([clientEmails(), studioEmail()]);
  await updateSlot(slotId, s => { if (s.reservation?.id === r!.id) s.reservation.emailsSent = !!(s.reservation.welcomeSentAt && s.reservation.questionnaireSentAt && s.reservation.studioSentAt); });
  const failed = results.find(result => result.status === "rejected");
  if (failed?.status === "rejected") throw failed.reason;
}

export async function sendBalanceReceipt(slotId: string) {
  const slot = (await inventoryStore.read(slotId))?.data, r = slot?.reservation, plan = r?.paymentPlan;
  if (!slot || !r || !plan?.balancePaidCents || plan.balanceReceiptSentAt) return;
  if (bookingPaymentSummary(r).balance !== 0 || !plan.balanceInvoiceUrl) throw Error("The balance receipt is not ready.");
  await sendEmail({ to: r.email, ...balanceReceiptEmail(slot), idempotencyKey: `christmas-balance-receipt-v1-${r.id}` });
  await updateSlot(slotId, s => { if (s.reservation?.id === r.id && s.reservation.paymentPlan) s.reservation.paymentPlan.balanceReceiptSentAt = Date.now(); });
}

/** Sent only after the studio records the appointment agreed with the family. */
export async function sendScheduleConfirmation(slotId: string) {
  const slot = (await inventoryStore.read(slotId))?.data, r = slot?.reservation;
  if (!slot?.flexible || !r || r.status !== "paid" || awaitingSchedule(slot)) return;
  const key = `christmas-schedule-${r.id}-${r.scheduleVersion ?? 1}`;
  if (r.scheduleEmailKey === key) return;
  await sendEmail({ to: r.email, ...scheduleConfirmationEmail(slot),
    attachments: [{ filename: "Christmas-session.ics", content: calendarAttachment(slot) }], idempotencyKey: key });
  await updateSlot(slotId, s => { if (s.reservation?.id === r.id && s.reservation.scheduleVersion === r.scheduleVersion) s.reservation.scheduleEmailKey = key; });
}
