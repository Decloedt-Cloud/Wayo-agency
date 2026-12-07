import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";
import { contentSecurityPolicy } from "@/lib/csp";
import { splitLocalePrefix } from "@/lib/locale";

const handleAuth = NextAuth(authConfig).auth as unknown as (
  request: NextRequest,
  event: NextFetchEvent,
) => Promise<Response> | Response;

function withPath(request: NextRequest, pathname: string) {
  const headers = new Headers(request.headers);
  headers.set("x-pathname", pathname);
  return headers;
}

function policyFor(headers: Headers, development: boolean) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const policy = contentSecurityPolicy({ development, nonce });
  if (!development) headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", policy);
  return policy;
}

function canonicalRedirect(request: NextRequest): NextResponse | null {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured?.startsWith("https://")) return null;
  let expected: URL;
  try {
    expected = new URL(configured);
  } catch {
    return null;
  }
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "").split(":")[0] ?? "";
  if (!host || host === "localhost" || host === "127.0.0.1") return null;
  const proto = request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol.replace(":", "");
  const stripWww = host === `www.${expected.hostname}`;
  const bare = stripWww ? expected.hostname : host;
  if (bare !== expected.hostname) return null;
  if (proto === "https" && !stripWww) return null;
  const url = request.nextUrl.clone();
  url.protocol = "https:";
  url.hostname = expected.hostname;
  url.port = expected.port;
  return NextResponse.redirect(url, 301);
}

function redirectTarget(request: NextRequest, pathname: string) {
  const headerHost = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
  const hostname = headerHost.split(":")[0];
  const internal = !hostname || hostname === "localhost" || hostname === "127.0.0.1";
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!internal) {
    const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() === "http" ? "http" : "https";
    const url = new URL(pathname, `${proto}://${headerHost}`);
    url.search = request.nextUrl.search;
    return url;
  }
  if (configured?.startsWith("https://")) {
    const url = new URL(pathname, configured);
    url.search = request.nextUrl.search;
    return url;
  }
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.protocol = "http:";
  return url;
}

function rewriteTarget(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  return url;
}

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const development = process.env.NODE_ENV !== "production";
  const redirect = canonicalRedirect(request);
  if (redirect) return redirect;

  if (request.nextUrl.pathname === "/_wayo/live" || request.nextUrl.pathname === "/wayo-live") {
    const response = request.nextUrl.pathname === "/wayo-live"
      ? NextResponse.next()
      : NextResponse.rewrite(rewriteTarget(request, "/wayo-live"));
    response.headers.set("Cache-Control", "private, no-cache, no-store, max-age=0, must-revalidate");
    return response;
  }

  if (request.nextUrl.pathname.startsWith("/admin")) {
    const response = handleAuth(request, event);
    if (response instanceof Response) {
      response.headers.set("Content-Security-Policy", contentSecurityPolicy({ development, nonce: Buffer.from(crypto.randomUUID()).toString("base64") }));
    }
    return response;
  }

  const { locale: prefix, path } = splitLocalePrefix(request.nextUrl.pathname);
  if (prefix || request.nextUrl.searchParams.has("lang")) {
    const url = redirectTarget(request, path);
    url.searchParams.delete("lang");
    return NextResponse.redirect(url, 301);
  }

  if (request.nextUrl.pathname.startsWith("/api/") || /\.[a-z0-9]+$/i.test(request.nextUrl.pathname)) {
    const headers = withPath(request, path);
    const policy = policyFor(headers, development);
    const response = NextResponse.next({ request: { headers } });
    response.headers.set("Content-Security-Policy", policy);
    return response;
  }

  const headers = withPath(request, path);
  const policy = policyFor(headers, development);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", policy);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|logos/).*)"],
};
