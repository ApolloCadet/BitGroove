import { apiErrorResponse, readJsonObject } from "@/lib/api";
import { db } from "@/lib/db";
import { mapAlbumRow, parseAlbumInput, type AlbumRow } from "@/lib/albums";

export async function GET() {
  try {
    const { results } = await db
      .prepare("SELECT * FROM albums ORDER BY addedDate DESC")
      .all<AlbumRow>();
    return Response.json(results.map(mapAlbumRow));
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await readJsonObject(request);
    const input = parseAlbumInput(body);
    const addedDate = new Date().toISOString().slice(0, 10);

    const row = await db
      .prepare(
        `INSERT INTO albums
          (title, artist, year, genre, format, condition, rating, purchasePrice,
           purchaseDate, notes, tracks, color, addedDate)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         RETURNING *`,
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
        addedDate,
      )
      .first<AlbumRow>();

    if (!row) throw new Error("Album insert did not return the created row.");
    return Response.json(mapAlbumRow(row), { status: 201 });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
