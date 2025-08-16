import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");

  if (secret !== process.env.STRAPI_HOOK_SECRET) {
    return NextResponse.json({ message: "Invalid token" }, { status: 401 });
  }

  const body = await req.json();

  revalidateTag(body.model);

  return NextResponse.json({
    status: 200,
    revalidated: true,
    now: Date.now(),
    body,
  });
}
