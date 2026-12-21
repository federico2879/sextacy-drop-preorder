import type { CartItem } from "@/context/CartContext";

// Public URL of the deployed Google Apps Script web app, not a credential.
// Private sheet is accessed only by the deployed order-ingestion web app.
export const PREORDER_ENDPOINT = "https://script.google.com/macros/s/AKfycbwRxISaRWfysPsXhJPnrsmfcGK6GKeMNu61n-Slbt3cBCY9SMPmCLp7y1G5wbapgImMVw/exec";
export const PREORDER_ENABLED = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(PREORDER_ENDPOINT);

export interface PreorderPayload {
  requestId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  instagram: string;
  privacy: boolean;
  website: string; // spam honeypot; must remain blank
  items: CartItem[];
}
export interface PreorderReceipt { code: string; total: number }

export async function submitPreorder(payload: PreorderPayload): Promise<PreorderReceipt> {
  if (!PREORDER_ENABLED) throw new Error("Preorders are not open yet.");
  const body = new URLSearchParams({ payload: JSON.stringify(payload), mode: "json" });
  const result = await fetch(PREORDER_ENDPOINT, {
    method: "POST",
    body,
    redirect: "follow",
    credentials: "omit",
    signal: AbortSignal.timeout(25000),
  });
  if (!result.ok) throw new Error("The confirmation could not be verified.");
  const reply: unknown = await result.json();
  if (typeof reply !== "object" || reply === null) throw new Error("Invalid confirmation.");
  const data = reply as Record<string, unknown>;
  if (data.ok !== true) throw new Error(typeof data.message === "string" ? data.message : "The request could not be confirmed.");
  if (data.requestId !== payload.requestId || typeof data.code !== "string" || !/^SXT-02-\d{4,}$/.test(data.code) || typeof data.total !== "number" || !Number.isFinite(data.total)) {
    throw new Error("The confirmation could not be verified.");
  }
  return { code: data.code, total: data.total };
}
