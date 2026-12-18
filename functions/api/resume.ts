interface R2ObjectLike {
  size: number;
  httpEtag?: string;
}

interface R2ObjectBodyLike extends R2ObjectLike {
  body: ReadableStream;
}

interface R2BucketLike {
  get(key: string): Promise<R2ObjectBodyLike | null>;
  head(key: string): Promise<R2ObjectLike | null>;
}

interface ResumeEnv {
  RESUME_BUCKET?: R2BucketLike;
  RESUME_OBJECT_KEY?: string;
}

interface PagesFunctionContext {
  request: Request;
  env: ResumeEnv;
}

const DEFAULT_OBJECT_KEY = "Tom_Sabu_Resume_2026-Fullstack.pdf";
const DOWNLOAD_FILENAME = "Tom_Sabu_Resume_2026-Fullstack.pdf";

function buildSecurityHeaders(isDownload: boolean, obj: R2ObjectLike): Headers {
  const headers = new Headers();
  headers.set("Content-Type", "application/pdf");
  headers.set(
    "Content-Disposition",
    isDownload
      ? `attachment; filename="${DOWNLOAD_FILENAME}"`
      : `inline; filename="${DOWNLOAD_FILENAME}"`
  );
  headers.set("Cache-Control", "public, max-age=300, stale-while-revalidate=60");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("Content-Security-Policy", "default-src 'none'; frame-ancestors 'self'");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("X-Robots-Tag", "noindex, nofollow");

  if (obj.httpEtag) {
    headers.set("ETag", obj.httpEtag);
  }
  if (typeof obj.size === "number") {
    headers.set("Content-Length", String(obj.size));
  }

  return headers;
}

function jsonError(message: string, status: number, extraHeaders?: Record<string, string>) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, nofollow",
      ...extraHeaders,
    },
  });
}

export async function onRequest(context: PagesFunctionContext): Promise<Response> {
  const { request, env } = context;

  // Strictly allow GET and HEAD only
  if (request.method !== "GET" && request.method !== "HEAD") {
    return jsonError("Method Not Allowed", 405, { Allow: "GET, HEAD" });
  }

  if (!env.RESUME_BUCKET) {
    return jsonError("Resume storage is not configured.", 503);
  }

  // Hardcoded/env-configured key only (never derived from user input -> prevents SSRF & path traversal)
  const objectKey = env.RESUME_OBJECT_KEY?.trim() || DEFAULT_OBJECT_KEY;
  const isDownload = new URL(request.url).searchParams.get("download") === "1";

  if (request.method === "HEAD") {
    const headObj = await env.RESUME_BUCKET.head(objectKey);
    if (!headObj) {
      return jsonError("Resume PDF not found.", 404);
    }
    return new Response(null, {
      status: 200,
      headers: buildSecurityHeaders(isDownload, headObj),
    });
  }

  const object = await env.RESUME_BUCKET.get(objectKey);
  if (!object) {
    return jsonError("Resume PDF not found.", 404);
  }

  const headers = buildSecurityHeaders(isDownload, object);

  const ifNoneMatch = request.headers.get("If-None-Match");
  if (ifNoneMatch && object.httpEtag && ifNoneMatch === object.httpEtag) {
    return new Response(null, { status: 304, headers });
  }

  return new Response(object.body, { status: 200, headers });
}
