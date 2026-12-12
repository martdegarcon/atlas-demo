import { tripAccess } from "@/lib/auth"
import { getPhoto } from "@/lib/trips-repo"

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^[A-Za-z0-9-]{1,64}$/.test(id)) return new Response("Not found", { status: 404 })
  const photo = await getPhoto(id, await tripAccess())
  if (!photo) return new Response("Not found", { status: 404 })
  // Доступ к фото может измениться вместе с видимостью поездки.
  return new Response(Buffer.from(photo.data), {
    headers: {
      "content-type": photo.mime,
      "cache-control": "private, no-store",
      "x-content-type-options": "nosniff",
    },
  })
}
