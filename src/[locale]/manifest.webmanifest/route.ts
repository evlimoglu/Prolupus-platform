import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function GET(req: NextRequest) {
  const url = new URL("/manifest.webmanifest", req.url);
  return NextResponse.redirect(url);
}
