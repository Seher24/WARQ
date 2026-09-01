import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteNovel, getNovels, getNovel, saveNovel } from "@/lib/data";
import { generateId } from "@/lib/utils";
import type { Novel } from "@/lib/types";
import { jsonError } from "@/lib/api-error";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (id) {
    const novel = await getNovel(id);
    if (!novel) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(novel);
  }
  const novels = await getNovels();
  return NextResponse.json(novels);
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const now = new Date().toISOString();
  try {
    const novel: Novel = {
      id: body.id || generateId("novel"),
      title: body.title,
      description: body.description,
      chapters: body.chapters || [],
      createdAt: body.createdAt || now,
      updatedAt: now,
    };
    await saveNovel(novel);
    return NextResponse.json(novel);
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
  const deleted = await deleteNovel(id);
  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
