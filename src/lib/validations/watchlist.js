import { z } from "zod";
import { MAX_TITLE_LENGTH, MIN_MOVIE_YEAR,   WATCH_STATUSES, } from "@/lib/constants";

export const listWatchlistQuerySchema = z.object({
  status: z.enum(WATCH_STATUSES).optional(),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

export const createWatchlistItemSchema = z.object({
  tmdbId: z.number().int().positive(),
  title: z.string().trim().min(1).max(MAX_TITLE_LENGTH),
  year: z
    .number()
    .int()
    .min(MIN_MOVIE_YEAR)
    .max(new Date().getFullYear() + 5)
    .optional(),
  posterPath: z.string().trim().startsWith("/").max(200).optional(),
});