import { AtlasApp } from "@/components/atlas-app"
import { adminConfigured, guestConfigured, sessionRole } from "@/lib/auth"
import { listTrips } from "@/lib/trips-repo"

export const dynamic = "force-dynamic"

// Главная: гость видит только публичные поездки, владелец — все и может править
export default async function Home() {
  const role = await sessionRole()
  const trips = await listTrips({ includePrivate: role === "admin", includeGuest: role === "guest" })
  return <AtlasApp initialTrips={trips} isAdmin={role === "admin"} isGuest={role === "guest"} loginEnabled={adminConfigured()} guestLoginEnabled={guestConfigured()} />
}
