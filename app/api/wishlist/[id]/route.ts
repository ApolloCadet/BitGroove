import { ApiError, apiErrorResponse, readJsonObject } from "@/lib/api";
import { db } from "@/lib/db";
import { parseWishlistInput } from "@/lib/wishlist";
import type { WishlistItem } from "@/types";

type RouteContext = { params: Promise<{ id: string }> };

function parseWishlistId(value: string): number {
  if (!/^[1-9]\d*$/.test(value)) {
    throw new ApiError("Wishlist ID must be a positive integer.", 400);
  }
  const id = Number(value);
  if (!Number.isSafeInteger(id)) {
    throw new ApiError("Wishlist ID is outside the supported range.", 400);
  }
  return id;
}

export async function GET(_request: Request, { params }: RouteContext) {
  try {
    const id = parseWishlistId((await params).id);
    const item = await db
      .prepare("SELECT * FROM wishlist_items WHERE id = ?")
      .bind(id)
      .first<WishlistItem>();
    if (!item) throw new ApiError("Wishlist item not found.", 404);
    return Response.json(item);
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const id = parseWishlistId((await params).id);
    const current = await db
      .prepare("SELECT * FROM wishlist_items WHERE id = ?")
      .bind(id)
      .first<WishlistItem>();
    if (!current) throw new ApiError("Wishlist item not found.", 404);

    const input = parseWishlistInput(await readJsonObject(request), current);
    await db
      .prepare(
        `UPDATE wishlist_items
         SET title = ?, artist = ?, year = ?, genre = ?, format = ?, priority = ?,
             targetPrice = ?, color = ?
         WHERE id = ?`,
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
        id,
      )
      .run();

    return Response.json({ ...input, id });
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    const id = parseWishlistId((await params).id);
    const result = await db.prepare("DELETE FROM wishlist_items WHERE id = ?").bind(id).run();
    if (result.meta.changes === 0) throw new ApiError("Wishlist item not found.", 404);
    return new Response(null, { status: 204 });
  } catch (error) {
    return apiErrorResponse(error);
  }
}
