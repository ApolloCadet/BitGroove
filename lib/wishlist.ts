import type { Format, Priority, WishlistItem } from "@/types";
import { ApiError, enumField, numberField, stringField } from "@/lib/api";

const formats = ["vinyl", "cd", "cassette"] as const satisfies readonly Format[];
const priorities = ["low", "medium", "high"] as const satisfies readonly Priority[];

export function parseWishlistInput(
  body: Record<string, unknown>,
  current?: WishlistItem,
): Omit<WishlistItem, "id"> {
  const year = numberField(body, "year", current?.year);
  const targetPrice = numberField(body, "targetPrice", current?.targetPrice);

  if (!Number.isInteger(year) || year < 0 || year > 9999) {
    throw new ApiError('"year" must be a valid whole year.', 400);
  }
  if (targetPrice < 0) {
    throw new ApiError('"targetPrice" cannot be negative.', 400);
  }

  return {
    title: stringField(body, "title", current?.title),
    artist: stringField(body, "artist", current?.artist),
    year,
    genre: stringField(body, "genre", current?.genre, true),
    format: enumField(body, "format", formats, current?.format),
    priority: enumField(body, "priority", priorities, current?.priority),
    targetPrice,
    color: stringField(body, "color", current?.color ?? "#A69BC8"),
  };
}
