import "server-only";
import mongoose from "mongoose";
const STATES = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

export function getConnectionStatus() {
  return STATES[mongoose.connection.readyState] ?? "unknown";
}
