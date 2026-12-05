"use client"

import { useSyncExternalStore } from "react"
import { isIosNonSafari } from "@/lib/card/ios-save"

// The user agent never changes during a visit, so there is nothing to subscribe to.
const noop = () => undefined
const subscribe = () => noop
const onClient = () => isIosNonSafari(navigator.userAgent, navigator.maxTouchPoints)
const onServer = () => false

/**
 * Shown under "Save my contact" only on an iPhone or iPad browser that is not Safari, where
 * iOS shows the New Contact form but cannot save it (lib/card/ios-save.ts).
 */
export function IosSaveHint({ className = "" }: { className?: string }) {
  const show = useSyncExternalStore(subscribe, onClient, onServer)
  if (!show) return null
  return (
    <p role="note" className={`text-sm text-gray-600 ${className}`}>
      On iPhone, contacts save from Safari. If it doesn&rsquo;t save, open this page in Safari (the share
      or &hellip; menu, then <span className="font-semibold">Open in Safari</span>) and tap again.
    </p>
  )
}
