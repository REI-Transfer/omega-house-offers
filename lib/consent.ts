// The agreement line under the submit button, and the proof of it saved with every lead.
// The form shows consentParts() and the server saves consentText(), so the saved wording is
// always the wording the seller saw.

/** Date shown on the Terms and Privacy pages. Change it whenever either page or the line changes. */
export const LEGAL_VERSION = "2026-12-22"
export const LEGAL_VERSION_LABEL = "December 22, 2026"
export const SUBMIT_LABEL = "Get My Cash Offer"

export const consentParts = (companyName: string): { text: string; href?: string }[] => [
  { text: "By submitting, you agree to the " },
  { text: "Terms & Conditions", href: "/terms" },
  { text: " and " },
  { text: "Privacy Policy", href: "/privacy" },
  { text: `${companyName ? ` of ${companyName}` : ""}.` },
]
export const consentText = (companyName: string) => consentParts(companyName).map((p) => p.text).join("")

/** Built on the server at submit time: the browser can't set the time, IP or wording. */
export function consentStamp(request: Request, ip: string, companyName: string) {
  const h = request.headers
  const host = h.get("x-forwarded-host") || h.get("host") || ""
  return {
    agreed: true,
    agreed_at: new Date().toISOString(),
    ip,
    user_agent: (h.get("user-agent") || "").slice(0, 400),
    page: (h.get("referer") || "").slice(0, 1000),
    wording: consentText(companyName),
    button: SUBMIT_LABEL,
    terms_url: `https://${host}/terms`,
    privacy_url: `https://${host}/privacy`,
    legal_version: LEGAL_VERSION,
    // The exact site version that was live: the Terms as shown can be read back from it.
    site_version: process.env.VERCEL_GIT_COMMIT_SHA || "",
  }
}
