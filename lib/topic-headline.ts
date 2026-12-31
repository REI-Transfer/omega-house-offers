import { headers } from "next/headers"
import type { Brand } from "@/lib/brand"

/**
 * Topic headlines: the hero headline and subheadline follow the ad the visitor came from.
 *
 *  - HEADLINE_CITIES is the on switch: "City, ST" entries separated by ";". The FIRST one is the
 *    main city, used when the visitor's own city is not listed. Empty = the page is exactly
 *    HEADLINE / HEADLINE_ACCENT / SUBHEADLINE, and stays static.
 *  - HEADLINE_ADS maps running ads to a topic: "inherited:ID,ID;payments:ID;repairs:ID"
 *    (ID = the ad id Meta sends in utm_content).
 *  - New links can carry the topic themselves: ?topic=inherited
 *  - HEADLINE_<TOPIC> and SUBHEADLINE_<TOPIC> optionally replace the standard copy below.
 *    "{city}" marks where the city goes.
 *
 * No topic, or anything missing or unknown = the default headline. Nothing from the link is ever
 * printed: the topic only selects from this list, the city only from HEADLINE_CITIES.
 */
const TOPICS = {
  inherited: {
    headline: "Inherited a House in {city}? Sell It As Is and Leave the Stuff Behind.",
    subheadline: "No cleaning it out. No repairs. No flying back. Get a fair cash offer in 24 hours.",
    // Heirs often live far from the house, so their own location says nothing about it.
    useVisitorCity: false,
  },
  payments: {
    headline: "Can't Afford Your {city} House Anymore? Sell It Before You Lose It.",
    subheadline: "Nothing to pay up front. What you owe comes out of the sale. Get a fair cash offer in 24 hours.",
    useVisitorCity: true,
  },
  repairs: {
    headline: "Can't Afford to Fix Up Your {city} House? Sell It As Is.",
    subheadline: "No repairs, no cleaning, no fees. Get a fair cash offer in 24 hours, just the way it sits today.",
    useVisitorCity: true,
  },
} as const

type Topic = keyof typeof TOPICS
type SearchParams = Record<string, string | string[] | undefined>

const env = (name: string): string => (process.env[name] ?? "").trim()

const toTopic = (value: string): Topic | null => {
  const key = value.trim().toLowerCase()
  return Object.hasOwn(TOPICS, key) ? (key as Topic) : null
}

const first = (value: string | string[] | undefined): string =>
  ((Array.isArray(value) ? value[0] : value) ?? "").trim()

function parseCities(raw: string): { name: string; state: string }[] {
  return raw
    .split(";")
    .map((entry) => {
      const [name = "", state = ""] = entry.split(",").map((part) => part.trim())
      return { name, state: state.toUpperCase() }
    })
    .filter((city) => city.name && city.state)
}

function topicForAd(adId: string, raw: string): Topic | null {
  if (!adId) return null
  for (const group of raw.split(";")) {
    const [name, ids = ""] = group.split(":")
    if (ids.split(",").some((id) => id.trim() === adId)) return toTopic(name)
  }
  return null
}

const decode = (value: string): string => {
  try {
    return decodeURIComponent(value)
  } catch {
    return ""
  }
}

/** The brand with the headline and subheadline for this visit, or unchanged when no topic applies. */
export async function withTopicHeadline(brand: Brand, searchParams: Promise<SearchParams>): Promise<Brand> {
  const cities = parseCities(env("HEADLINE_CITIES"))
  if (cities.length === 0) return brand

  const params = await searchParams
  const topic = toTopic(first(params.topic)) ?? topicForAd(first(params.utm_content), env("HEADLINE_ADS"))
  if (!topic) return brand

  const copy = TOPICS[topic]
  let city = cities[0].name
  if (copy.useVisitorCity) {
    // Vercel's estimate of where the visitor is, from their connection.
    const h = await headers()
    const name = decode(h.get("x-vercel-ip-city") ?? "").trim().toLowerCase()
    const state = (h.get("x-vercel-ip-country-region") ?? "").toUpperCase()
    const inUS = h.get("x-vercel-ip-country") === "US"
    city = cities.find((c) => inUS && c.state === state && c.name.toLowerCase() === name)?.name ?? city
  }

  const fill = (text: string) => text.replaceAll("{city}", city)
  const suffix = topic.toUpperCase()
  const headline = fill(env(`HEADLINE_${suffix}`) || copy.headline)
  // Same look as today: what follows the question goes on its own line, in the accent color.
  const split = headline.indexOf("? ")
  return {
    ...brand,
    headline: split < 0 ? headline : headline.slice(0, split + 1),
    headlineAccent: split < 0 ? "" : headline.slice(split + 2),
    subheadline: fill(env(`SUBHEADLINE_${suffix}`) || copy.subheadline),
  }
}
