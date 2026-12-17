import { NextResponse } from "next/server";
import { listRegistryBlocks } from "@/server/get-registry-block";

export function GET() {
  return NextResponse.json({ categories: listRegistryBlocks() });
}
