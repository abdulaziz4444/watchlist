import { NextResponse } from "next/server";

export function jsonError(message, status, details) {
  const body = { error: message };

  if (details) {
    body.details = details;
  }

  return NextResponse.json(body, { status });
}