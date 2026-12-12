import { redirect } from "next/navigation"
import { AtlasApp } from "@/components/atlas-app"
import { adminConfigured, guestConfigured, sessionRole } from "@/lib/auth"
import { listTrips } from "@/lib/trips-repo"

export const dynamic = "force-dynamic"

export default async function GuestPage() {
  if (await sessionRole()) redirect("/")
  const trips = await listTrips({ includePrivate: false })
  return <AtlasApp initialTrips={trips} isAdmin={false} loginEnabled={adminConfigured()}
    guestLoginEnabled={guestConfigured()} initialLoginRole="guest" />
}
