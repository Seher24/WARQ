import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getWriter, updateWriter } from "@/lib/data";
import { jsonError } from "@/lib/api-error";

export async function GET() {
  const writer = await getWriter();
  return NextResponse.json(writer);
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const writer = await updateWriter(body);
    return NextResponse.json(writer);
  } catch (error) {
    return NextResponse.json(jsonError(error), { status: 500 });
  }
}
