import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  return proxy(request);
}

export async function POST(request: NextRequest) {
  return proxy(request);
}

export async function PUT(request: NextRequest) {
  return proxy(request);
}

export async function DELETE(request: NextRequest) {
  return proxy(request);
}

const API_PREFIX = '/api';
function proxy(request: NextRequest) {
  const requestUrl = request.url;
  const apiIndex = requestUrl.indexOf(API_PREFIX);
  const pathname = requestUrl.substring(apiIndex + API_PREFIX.length);

  const proxyURL = new URL(process.env.BACKEND_URL + pathname);
  const proxyRequest = new Request(proxyURL, request);

  return fetch(proxyRequest);
}
