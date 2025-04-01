import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  res.headers.set("x-current-path", req.nextUrl.pathname); // Inject pathname into headers
  return res;
}
export const config = {
    matcher: ["/","/account/:path*", "/profile/:path*"], // Middleware only runs on these paths
  };
  