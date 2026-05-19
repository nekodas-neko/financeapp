export async function GET() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/accounts`,
    {
      headers: { "X-Api-Key": process.env.API_KEY! },
      cache: "no-store",
    }
  )
  const data = await res.json()
  return Response.json(data, { status: res.status })
}
