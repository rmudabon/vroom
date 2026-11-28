import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { DB_NAME } from "@/lib/constants";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(DB_NAME);
    const vehicles = await db.collection("vehicles").find({}).toArray();

    return NextResponse.json(vehicles);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch vehicles" },
      { status: 500 },
    );
  }
}
