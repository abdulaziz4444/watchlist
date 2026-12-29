import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db/connect";
import { getConnectionStatus } from "@/lib/db/status";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectToDatabase();
    await mongoose.connection.db.admin().ping();

    return NextResponse.json({
      status: "ok",
      database: getConnectionStatus(),
      name: mongoose.connection.name,
      checkedAt: new Date().toISOString(),
      uptimeSeconds: Math.round(process.uptime()),
    });
  } catch (error) {
    console.error("Health check failed:", error);

    return NextResponse.json(
      { status: "error", database: "disconnected" },
      { status: 503 },
    );
  }
}
