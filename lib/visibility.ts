import type { DetailVisibility, Trip } from "./types"

export type TripAccess = { includePrivate: boolean; includeGuest?: boolean }

export function tripVisibility(trip: Trip): DetailVisibility | null {
  return trip.isPublic ? null : trip.isGuestVisible ? "guest" : "private"
}

export function restrictVisibility(parent?: DetailVisibility | null, child?: DetailVisibility | null): DetailVisibility | null {
  if (parent === "private" || child === "private") return "private"
  return parent ?? child ?? null
}

// Filter from the outside in. A child can narrow the parent’s audience.
export function visibleTripDetails(trip: Trip, access: TripAccess): Trip {
  if (access.includePrivate) return trip
  const canSee = (visibility?: DetailVisibility | null) => !visibility || (visibility === "guest" && access.includeGuest)

  return {
    ...trip,
    cities: trip.cities.filter((city) => canSee(city.visibility)).map((city) => {
      const entries = city.entries?.flatMap((entry) => {
        if (!canSee(entry.visibility)) return []
        if (!entry.photo || canSee(entry.photoVisibility)) return [entry]

        const { photo, photoVisibility, ...textEntry } = entry
        return textEntry.text ? [textEntry] : []
      })
      return entries?.length ? { ...city, entries } : { ...city, entries: undefined }
    }),
  }
}
