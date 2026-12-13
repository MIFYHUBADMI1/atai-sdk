export type AnalyticsValue = string | number | boolean
export type AnalyticsProperties = Record<string, AnalyticsValue>
export type AnalyticsRevenue = { amount: number; currency: string }

type AtaiAnalyticsQueue = {
  track?: (name: string, properties?: AnalyticsProperties) => void
  conversion?: (name: string, properties?: AnalyticsProperties, revenue?: AnalyticsRevenue) => void
}

declare global {
  interface Window {
    ataiAnalytics?: AtaiAnalyticsQueue
  }
}

export function trackEvent(name: string, properties?: AnalyticsProperties) {
  if (typeof window === "undefined") return
  window.ataiAnalytics?.track?.(name, properties)
}

export function trackConversion(name: string, properties?: AnalyticsProperties, revenue?: AnalyticsRevenue) {
  if (typeof window === "undefined") return
  window.ataiAnalytics?.conversion?.(name, properties, revenue)
}
