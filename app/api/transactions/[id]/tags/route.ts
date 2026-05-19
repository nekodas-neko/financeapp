export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const body = await req.json()
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/transactions/${id}/tags`,
    {
      method: "PUT",
      headers: {
        "X-Api-Key": process.env.API_KEY!,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }
  )
  return Response.json(await res.json(), { status: res.status })
}
