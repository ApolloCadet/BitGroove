import { apiErrorResponse, readJsonObject } from "@/lib/api";
import { db } from "@/lib/db";
import { parseWishlistInput } from "@/lib/wishlist";
import type { WishlistItem } from "@/types";

export async function GET() {
  try {
    const { results } = await db
      .prepare(
        `SELECT * FROM wishlist_items
         ORDER BY CASE priority WHEN 'high' THEN 0 WHEN 'medium' THEN 1 ELSE 2 END,
                  title COLLATE NOCASE`,
      )
      .all<WishlistItem>();
    return Response.json(results);
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function POST(request: Request) {
  try {
    const input = parseWishlistInput(await readJsonObject(request));

    const item = await db
      .prepare(
        `INSERT INTO wishlist_items
          (title, artist, year, genre, format, priority, targetPrice, color)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         RETURNING *`,
      )
      .bind(
        input.title,
        input.artist,
        input.year,
        input.genre,
        input.format,
        input.priority,
        input.targetPrice,
        input.color,
      )
      .first<WishlistItem>();

    if (!item) throw new Error("Wishlist insert did not return the created row.");
    return Response.json(item, { status: 201 });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
