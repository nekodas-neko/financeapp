export async function GET() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/tags`,
    {
      headers: { "X-Api-Key": process.env.API_KEY! },
      cache: "no-store",
    }
  )
  const data = await res.json()
  return Response.json(data, { status: res.status })
}

export async function POST(req: Request) {
  const body = await req.json()
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/tags`,
    {
      method: "POST",
      headers: {
        "X-Api-Key": process.env.API_KEY!,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }
  )
  return Response.json(await res.json(), { status: res.status })
}
