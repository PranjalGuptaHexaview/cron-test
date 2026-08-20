import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

let count = 0;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const isReadOnly = searchParams.get("readonly") === "true";

  if (isReadOnly) {
    return NextResponse.json({ count });
  }

  count += 1;
  console.log(`[${new Date().toISOString()}] Cron endpoint triggered! Current count: ${count}`);

  return NextResponse.json({
    count,
    timestamp: new Date().toISOString(),
    message: "Cron executed successfully",
  });
}
