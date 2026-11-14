/**
 * Single submission service for all lead forms (audit + contact).
 *
 * To connect a real backend, set VITE_LEAD_ENDPOINT to a URL that accepts
 * JSON POSTs (e.g. a CRM webhook, Zapier/Make hook, Formspree or your API).
 * If it is not set, submissions are simulated: a short delay, then success,
 * and the payload is logged to the browser console for development.
 */
export type LeadPayload = { source: "audit" | "contact"; [key: string]: unknown };

export async function submitLead(payload: LeadPayload): Promise<{ ok: true }> {
  // Honeypot: bots fill hidden fields. Pretend success, send nothing.
  if (payload.website_confirm) return { ok: true };
  const endpoint = import.meta.env.VITE_LEAD_ENDPOINT as string | undefined;
  const body = { ...payload, submittedAt: new Date().toISOString() };
  if (!endpoint) {
    await new Promise((r) => setTimeout(r, 1200));
    console.info("[submitLead] Simulated submission (set VITE_LEAD_ENDPOINT to go live):", body);
    return { ok: true };
  }
  const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`Submission failed (${res.status})`);
  return { ok: true };
}

export type Tier = "qualified" | "nurture";
/** Simple qualification: score budget + timeline + decision-maker. */
export function qualifyLead(input: { budget: string; timeline: string; decisionMaker: string }): Tier {
  const budgetScore: Record<string, number> = { "under-5k": 0, "5-15k": 1, "15-40k": 2, "40k-plus": 3, unsure: 0 };
  const timelineScore: Record<string, number> = { asap: 2, "1-3m": 2, "3-6m": 1, exploring: 0 };
  const dmScore: Record<string, number> = { yes: 2, shared: 1, no: 0 };
  const score = (budgetScore[input.budget] ?? 0) + (timelineScore[input.timeline] ?? 0) + (dmScore[input.decisionMaker] ?? 0);
  return score >= 4 && (budgetScore[input.budget] ?? 0) >= 1 ? "qualified" : "nurture";
}
