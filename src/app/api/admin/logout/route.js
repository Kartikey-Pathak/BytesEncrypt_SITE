import { NextResponse } from "next/server";
import { getAdminCookieOptions, verifyCsrf } from "@/lib/auth";

export async function POST(request) {
  const csrf = verifyCsrf(request);
  if (!csrf.ok) {
    return NextResponse.json({ error: csrf.error }, { status: 403 });
  }

  const response = NextResponse.json({ ok: true }, { status: 200 });
  response.cookies.set({
    ...getAdminCookieOptions(0),
    value: "",
  });

  return response;
}
