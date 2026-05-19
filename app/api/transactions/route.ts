export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const upstream = new URL(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/transactions`
  )
  searchParams.forEach((v, k) => upstream.searchParams.set(k, v))
  const res = await fetch(upstream.toString(), {
    headers: { "X-Api-Key": process.env.API_KEY! },
    cache: "no-store",
  })
  return Response.json(await res.json(), { status: res.status })
}
