import { ApiError, apiErrorResponse, readJsonObject } from "@/lib/api";
import { db } from "@/lib/db";
import { mapAlbumRow, parseAlbumInput, type AlbumRow } from "@/lib/albums";

type RouteContext = { params: Promise<{ id: string }> };

function parseAlbumId(value: string): number {
  if (!/^[1-9]\d*$/.test(value)) {
    throw new ApiError("Album ID must be a positive integer.", 400);
  }
  const id = Number(value);
  if (!Number.isSafeInteger(id)) {
    throw new ApiError("Album ID is outside the supported range.", 400);
  }
  return id;
}

async function findAlbum(id: number) {
  const row = await db
    .prepare("SELECT * FROM albums WHERE id = ?")
    .bind(id)
    .first<AlbumRow>();

  return row ? mapAlbumRow(row) : null;
}

export async function GET(_request: Request, { params }: RouteContext) {
  try {
    const id = parseAlbumId((await params).id);
    const album = await findAlbum(id);
    if (!album) throw new ApiError("Album not found.", 404);
    return Response.json(album);
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const id = parseAlbumId((await params).id);
    const current = await findAlbum(id);
    if (!current) throw new ApiError("Album not found.", 404);

    const input = parseAlbumInput(await readJsonObject(request), current);
    await db
      .prepare(
        `UPDATE albums
         SET title = ?, artist = ?, year = ?, genre = ?, format = ?, condition = ?,
             rating = ?, purchasePrice = ?, purchaseDate = ?, notes = ?, tracks = ?, color = ?
         WHERE id = ?`,
      )
      .bind(
        input.title,
        input.artist,
        input.year,
        input.genre,
        input.format,
        input.condition,
        input.rating,
        input.purchasePrice,
        input.purchaseDate,
        input.notes,
        JSON.stringify(input.tracks),
        input.color,
        id,
      )
      .run();

    return Response.json({ ...input, id, addedDate: current.addedDate });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    const id = parseAlbumId((await params).id);
    const result = await db.prepare("DELETE FROM albums WHERE id = ?").bind(id).run();
    if (result.meta.changes === 0) throw new ApiError("Album not found.", 404);
    return new Response(null, { status: 204 });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
