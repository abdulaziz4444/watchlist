import "server-only";

import { connectToDatabase } from "@/lib/db/connect";
import { WatchlistItem } from "@/lib/db/models/WatchlistItem";

function serializeItem(item) {
  return {
    id: item._id.toString(),
    tmdbId: item.tmdbId,
    title: item.title,
    year: item.year ?? null,
    posterPath: item.posterPath ?? null,
    status: item.status,
    rating: item.rating ?? null,
    notes: item.notes ?? "",
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
  };
}

export async function listWatchlistItems({ status, limit = 20 } = {}) {
  await connectToDatabase();

  const filter = status ? { status } : {}

  const items = await WatchlistItem.find(filter)
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();

  return items.map(serializeItem);
}

export async function createWatchlistItem(data) {
  await connectToDatabase();

  const item = await WatchlistItem.create(data);

  return serializeItem(item);
}
