import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  deletePoetry,
  getPoetries,
  getPoetry,
  savePoetry,
} from "@/lib/data";
import { generateId } from "@/lib/utils";
import type { Poetry } from "@/lib/types";
import { jsonError } from "@/lib/api-error";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (id) {
    const poetry = await getPoetry(id);
    if (!poetry) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(poetry);
  }
  const poetries = await getPoetries();
  return NextResponse.json(poetries);
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const now = new Date().toISOString();
    const poetry: Poetry = {
      id: body.id || generateId("poem"),
      title: body.title,
      content: body.content,
      createdAt: body.createdAt || now,
      updatedAt: now,
    };
    await savePoetry(poetry);
    return NextResponse.json(poetry);
  } catch (error) {
    return NextResponse.json(jsonError(error), { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "ID required" }, { status: 400 });
  }
  const deleted = await deletePoetry(id);
  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
