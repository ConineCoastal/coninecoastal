/**
 * Whether this visitor is on an iPhone or iPad in a browser that is not Safari.
 *
 * Safari hands a vCard to iOS Contacts, which saves it. Any other app (Chrome, Firefox, Edge,
 * the Google app, DuckDuckGo, LinkedIn, Facebook, Instagram, a QR-scanner app) shows the same
 * "New Contact" form, but the save fails silently unless that app has Contacts permission.
 * Seen at an event on 2026-12-03. Those visitors get a note to open the page in Safari.
 *
 * In-app browsers drop "Safari/" from the user agent; the named apps keep it but add their own
 * token. SFSafariViewController reports itself as Safari and cannot be told apart.
 */
const NOT_SAFARI = /CriOS|FxiOS|EdgiOS|OPiOS|GSA\/|DuckDuckGo|FBAN|FBAV|Instagram|LinkedInApp|Snapchat|Twitter/

export function isIosNonSafari(userAgent: string, maxTouchPoints = 0): boolean {
  const ios = /iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1)
  if (!ios) return false
  return !/Safari\//.test(userAgent) || NOT_SAFARI.test(userAgent)
}
