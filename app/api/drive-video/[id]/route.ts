import { NextRequest, NextResponse } from 'next/server';
import { ALLOWED_DRIVE_IDS } from '@/constants/videoPortfolio';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const DRIVE_USER_AGENT =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function buildUpstreamUrl(id: string): string {
  return `https://drive.usercontent.google.com/download?id=${encodeURIComponent(
    id
  )}&export=download&confirm=t`;
}

function buildUpstreamHeaders(request: NextRequest): Headers {
  const headers = new Headers();
  headers.set('User-Agent', DRIVE_USER_AGENT);

  const range = request.headers.get('range');
  if (range) {
    headers.set('Range', range);
  }

  const ifRange = request.headers.get('if-range');
  if (ifRange) {
    headers.set('If-Range', ifRange);
  }

  return headers;
}

function buildVideoResponseHeaders(upstreamHeaders: Headers): Headers {
  const headers = new Headers();
  headers.set('Content-Type', 'video/mp4');
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Content-Disposition', 'inline');
  headers.set('Cache-Control', 'public, max-age=3600');

  const contentRange = upstreamHeaders.get('content-range');
  if (contentRange) {
    headers.set('Content-Range', contentRange);
  }

  const contentLength = upstreamHeaders.get('content-length');
  if (contentLength) {
    headers.set('Content-Length', contentLength);
  }

  return headers;
}

function isAbortError(error: unknown, signal: AbortSignal): boolean {
  if (signal.aborted) {
    return true;
  }
  return (
    error instanceof Error &&
    (error.name === 'AbortError' || error.name === 'ResponseAborted')
  );
}

async function handleDriveVideoRequest(
  request: NextRequest,
  id: string | undefined,
  method: 'GET' | 'HEAD'
): Promise<Response> {
  if (!id || !ALLOWED_DRIVE_IDS.has(id)) {
    return NextResponse.json({ error: 'Video not found' }, { status: 404 });
  }

  let upstream: Response;
  try {
    upstream = await fetch(buildUpstreamUrl(id), {
      method,
      headers: buildUpstreamHeaders(request),
      signal: request.signal,
      cache: 'no-store',
    });
  } catch (error) {
    if (isAbortError(error, request.signal)) {
      return new Response(null, { status: 499 });
    }
    return NextResponse.json(
      { error: 'Unable to reach upstream video source' },
      { status: 502 }
    );
  }

  const upstreamContentType = upstream.headers.get('content-type') ?? '';
  if (
    (!upstream.ok && upstream.status !== 206) ||
    upstreamContentType.toLowerCase().includes('text/html')
  ) {
    if (upstream.body) {
      await upstream.body.cancel().catch(() => {});
    }
    if (request.signal.aborted) {
      return new Response(null, { status: 499 });
    }
    return NextResponse.json(
      { error: 'Upstream video source returned an invalid response' },
      { status: 502 }
    );
  }

  const headers = buildVideoResponseHeaders(upstream.headers);

  if (method === 'HEAD') {
    if (upstream.body) {
      await upstream.body.cancel().catch(() => {});
    }
    return new Response(null, {
      status: upstream.status,
      headers,
    });
  }

  return new Response(upstream.body, {
    status: upstream.status,
    headers,
  });
}

export async function GET(
  request: NextRequest,
  context: { params: { id: string } }
): Promise<Response> {
  return handleDriveVideoRequest(request, context.params?.id, 'GET');
}

export async function HEAD(
  request: NextRequest,
  context: { params: { id: string } }
): Promise<Response> {
  return handleDriveVideoRequest(request, context.params?.id, 'HEAD');
}
