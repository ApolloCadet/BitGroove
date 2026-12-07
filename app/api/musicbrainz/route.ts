import { ApiError, apiErrorResponse } from "@/lib/api";

interface MusicBrainzArtistCredit {
  name?: string;
  artist?: {
    name?: string;
  };
  joinphrase?: string;
}

interface MusicBrainzReleaseGroup {
  id?: string;
  title?: string;
  "first-release-date"?: string;
  "artist-credit"?: MusicBrainzArtistCredit[];
}

interface MusicBrainzSearchResponse {
  "release-group-count"?: number;
  "release-groups"?: MusicBrainzReleaseGroup[];
}

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("query")?.trim();
  if (!query) {
    return Response.json({ error: "A search query is required." }, { status: 400 });
  }

  const url = new URL("https://musicbrainz.org/ws/2/release-group/");
  url.searchParams.set("query", query);
  url.searchParams.set("fmt", "json");
  url.searchParams.set("limit", "20");

  let response: Response;
  try {
    response = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "BitGroove/0.1.0 (https://bitgroove.apollocadet.space)",
      },
    });
  } catch (error) {
    console.error("MusicBrainz search request failed:", error);
    return Response.json({ error: "MusicBrainz search is unavailable. Please try again." }, { status: 502 });
  }

  if (!response.ok) {
    console.error(`MusicBrainz search returned HTTP ${response.status}.`);
    return Response.json({ error: "MusicBrainz search is unavailable. Please try again." }, { status: 502 });
  }

  try {
    const data = (await response.json()) as MusicBrainzSearchResponse;
    const results = (data["release-groups"] ?? [])
      .filter((releaseGroup) => releaseGroup.id && releaseGroup.title)
      .map((releaseGroup) => ({
        id: releaseGroup.id!,
        title: releaseGroup.title!,
        artist: (releaseGroup["artist-credit"] ?? [])
          .map((credit) => `${credit.name ?? credit.artist?.name ?? ""}${credit.joinphrase ?? ""}`)
          .join("")
          .trim() || "Unknown artist",
        year: releaseGroup["first-release-date"]?.match(/^\d{4}/)?.[0]
          ? Number(releaseGroup["first-release-date"]!.slice(0, 4))
          : null,
      }));

    return Response.json({ results });
  } catch {
    return apiErrorResponse(new ApiError("MusicBrainz returned an invalid response.", 502));
  }
}
