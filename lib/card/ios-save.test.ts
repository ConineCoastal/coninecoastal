import { describe, expect, it } from "vitest"
import { isIosNonSafari } from "@/lib/card/ios-save"

const SAFARI =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1"
const CHROME_IOS =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0.6778.73 Mobile/15E148 Safari/604.1"
const GOOGLE_APP =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) GSA/343.0.695551749 Mobile/15E148 Safari/604.1"
const LINKEDIN =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [LinkedInApp]/9.30.1"
const WEBVIEW = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148"
const IPAD_DESKTOP_MODE =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0 Safari/604.1"
const ANDROID_CHROME =
  "Mozilla/5.0 (Linux; Android 14; SM-S921U) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36"
const MAC_SAFARI =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15"

describe("isIosNonSafari", () => {
  it("leaves iPhone Safari alone", () => expect(isIosNonSafari(SAFARI)).toBe(false))
  it("flags Chrome, the Google app, LinkedIn and bare web views on iPhone", () => {
    for (const ua of [CHROME_IOS, GOOGLE_APP, LINKEDIN, WEBVIEW]) expect(isIosNonSafari(ua)).toBe(true)
  })
  it("flags an iPad that reports a Mac user agent only when it has touch", () => {
    expect(isIosNonSafari(IPAD_DESKTOP_MODE, 5)).toBe(true)
    expect(isIosNonSafari(IPAD_DESKTOP_MODE, 0)).toBe(false)
  })
  it("leaves Android and desktop alone", () => {
    expect(isIosNonSafari(ANDROID_CHROME, 5)).toBe(false)
    expect(isIosNonSafari(MAC_SAFARI, 0)).toBe(false)
  })
})
