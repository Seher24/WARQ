import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteSong, getSongs, getSong, saveSong } from "@/lib/data";
import { generateId } from "@/lib/utils";
import type { Song } from "@/lib/types";
import { jsonError } from "@/lib/api-error";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (id) {
    const song = await getSong(id);
    if (!song) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(song);
  }
  const songs = await getSongs();
  return NextResponse.json(songs);
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const now = new Date().toISOString();
  try {
    const song: Song = {
      id: body.id || generateId("song"),
      title: body.title,
      youtubeUrl: body.youtubeUrl,
      description: body.description,
      createdAt: body.createdAt || now,
      updatedAt: now,
    };
    await saveSong(song);
    return NextResponse.json(song);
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
  const deleted = await deleteSong(id);
  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
