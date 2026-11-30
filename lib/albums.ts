import type { Album, Condition, Format } from "@/types";
import {
  ApiError,
  enumField,
  numberField,
  stringArrayField,
  stringField,
} from "@/lib/api";

const formats = ["vinyl", "cd", "cassette"] as const satisfies readonly Format[];
const conditions = ["Mint", "Near Mint", "Very Good", "Good", "Fair", "Poor"] as const satisfies readonly Condition[];

export type AlbumRow = Omit<Album, "tracks"> & { tracks: string };

export function mapAlbumRow(row: AlbumRow): Album {
  return { ...row, tracks: JSON.parse(row.tracks) as string[] };
}

export function parseAlbumInput(
  body: Record<string, unknown>,
  current?: Album,
): Omit<Album, "id" | "addedDate"> {
  const year = numberField(body, "year", current?.year);
  const rating = numberField(body, "rating", current?.rating);
  const purchasePrice = numberField(body, "purchasePrice", current?.purchasePrice);

  if (!Number.isInteger(year) || year < 0 || year > 9999) {
    throw new ApiError('"year" must be a valid whole year.', 400);
  }
  if (!Number.isInteger(rating) || rating < 0 || rating > 5) {
    throw new ApiError('"rating" must be an integer between 0 and 5.', 400);
  }
  if (purchasePrice < 0) {
    throw new ApiError('"purchasePrice" cannot be negative.', 400);
  }

  const tracks = stringArrayField(body, "tracks", current?.tracks ?? []);

  return {
    title: stringField(body, "title", current?.title),
    artist: stringField(body, "artist", current?.artist),
    year,
    genre: stringField(body, "genre", current?.genre, true),
    format: enumField(body, "format", formats, current?.format),
    condition: enumField(body, "condition", conditions, current?.condition),
    rating,
    purchasePrice,
    purchaseDate: stringField(body, "purchaseDate", current?.purchaseDate),
    notes: stringField(body, "notes", current?.notes ?? "", true),
    tracks,
    color: stringField(body, "color", current?.color ?? "#A69BC8"),
  };
}
