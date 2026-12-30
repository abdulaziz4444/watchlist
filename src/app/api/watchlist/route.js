import { NextResponse } from "next/server";
import { z } from "zod";
import { jsonError } from "../responses";
import { createWatchlistItem, listWatchlistItems } from "@/lib/data/watchlist";
import {
  createWatchlistItemSchema,
  listWatchlistQuerySchema,
} from "@/lib/validations/watchlist";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const searchParams = request.nextUrl.searchParams;

  const query = listWatchlistQuerySchema.safeParse({
    status: searchParams.get("status") ?? undefined,
    limit: searchParams.get("limit") ?? undefined,
  });

  if (!query.success) {
    return jsonError(
      "Invalid query parameters.",
      400,
      z.flattenError(query.error).fieldErrors,
    );
  }

  try {
    const items = await listWatchlistItems(query.data);
    return NextResponse.json({ items, count: items.length });
  } catch (error) {
    console.error("GET /api/watchlist failed:", error);
    return jsonError("Could not load the watchlist.", 500);
  }
}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return jsonError("Request body must be valid JSON.", 400);
  }

  const result = createWatchlistItemSchema.safeParse(body);

  if (!result.success) {
    return jsonError(
      "Invalid data.",
      400,
      z.flattenError(result.error).fieldErrors,
    );
  }

  try {
    const item = await createWatchlistItem(result.data);
    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    if (error?.code === 11000) {
      return jsonError("This movie is already in the watchlist.", 409);
    }

    console.error("POST /api/watchlist failed:", error);
    return jsonError("Could not save the movie.", 500);
  }
}
