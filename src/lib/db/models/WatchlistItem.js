import "server-only";

import mongoose from "mongoose";
import {
  MAX_NOTES_LENGTH,
  MAX_TITLE_LENGTH,
  MIN_MOVIE_YEAR,
  WATCH_STATUSES,
} from "@/lib/constants";

const watchlistItemSchema = new mongoose.Schema(
  {
    tmdbId: {
      type: Number,
      required: true,
      unique: true,
      min: 1,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: MAX_TITLE_LENGTH,
    },
    year: {
      type: Number,
      min: MIN_MOVIE_YEAR,
      max: new Date().getFullYear() + 5,
    },
    posterPath: {
      type: String,
      trim: true,
      maxlength: 200,
    },
    status: {
      type: String,
      enum: WATCH_STATUSES,
      default: "want_to_watch",
    },
    rating: {
      type: Number,
      min: 1,
      max: 10,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: MAX_NOTES_LENGTH,
      default: "",
    },
  },
  {
    timestamps: true,
    collection: "watchlist_items",
  },
);

export const WatchlistItem =
  mongoose.models.WatchlistItem ||
  mongoose.model("WatchlistItem", watchlistItemSchema);
