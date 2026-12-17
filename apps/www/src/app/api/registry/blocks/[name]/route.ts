import { NextResponse, type NextRequest } from "next/server";
import { getRegistryBlock } from "@/server/get-registry-block";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const block = getRegistryBlock(name);

  if (!block) {
    return NextResponse.json(
      { message: `Unknown block "${name}". Run "npx jsx-daisyui blocks" to list them.` },
      { status: 404 },
    );
  }

  return NextResponse.json(block);
}
