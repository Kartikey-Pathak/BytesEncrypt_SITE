import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { isCloudinaryConfigured } from "@/lib/cloudinary";
import { getAllowedIframeDomains } from "@/lib/validators";

export async function GET(request) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  return NextResponse.json({
    authenticated: true,
    admin: auth.admin,
    config: {
      cloudinaryConfigured: isCloudinaryConfigured(),
      allowedIframeDomains: getAllowedIframeDomains(),
    },
  });
}
