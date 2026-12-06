"use client";

import AlbumForm, { BLANK_FORM } from "@/components/albumForm";
import { useAppData } from "@/components/appDataProvider";
import type { Album, AlbumFormData } from "@/types";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

function albumToForm(album: Album): AlbumFormData {
  return {
    title: album.title,
    artist: album.artist,
    year: String(album.year),
    genre: album.genre,
    format: album.format,
    condition: album.condition,
    rating: album.rating,
    purchasePrice: String(album.purchasePrice),
    purchaseDate: album.purchaseDate,
    notes: album.notes,
  };
}

export default function AddAlbum() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const idParam = searchParams.get("id");
  const albumId = idParam === null ? null : Number(idParam);
  const { albums, loading, error, refresh } = useAppData();
  const album = albumId === null ? undefined : albums.find((item) => item.id === albumId);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const saveAlbum = async (form: AlbumFormData) => {
    if (saving) return;
    setSaving(true);
    setSaveError(null);

    try {
      const response = await fetch(
        albumId === null ? "/api/albums" : `/api/albums/${albumId}`,
        {
          method: albumId === null ? "POST" : "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      if (!response.ok) {
        const body: unknown = await response.json();
        const message =
          typeof body === "object" && body !== null && "error" in body &&
            typeof body.error === "string"
            ? body.error
            : `Could not save album (${response.status}).`;
        throw new Error(message);
      }

      router.push(albumId === null ? "/collection" : `/album?id=${albumId}`);
      await refresh();
    } catch (cause) {
      setSaveError(cause instanceof Error ? cause.message : "Could not save album.");
    } finally {
      setSaving(false);
    }
  };

  const cancel = () => {
    router.push(albumId === null ? "/collection" : `/album?id=${albumId}`);
  };

  if (loading) return <p style={{ padding: 28, color: "#A69BC8" }}>LOADING ALBUM FORM…</p>;
  if (error) return <p role="alert" style={{ padding: 28, color: "#E87575" }}>Could not load albums: {error}</p>;
  if (albumId !== null && (!Number.isSafeInteger(albumId) || albumId < 1 || !album)) {
    return <p style={{ padding: 28, color: "#A69BC8" }}>Album not found.</p>;
  }

  return (
    <div style={{ padding: "24px 28px 40px" }}>
      <h2 style={{ fontFamily: "Press Start 2P", fontSize: 12, color: "#F2C66D", marginBottom: 24 }}>
        {album ? "EDIT ALBUM" : "ADD ALBUM"}
      </h2>
      <AlbumForm
        key={album?.id ?? "new-album"}
        initial={album ? albumToForm(album) : BLANK_FORM}
        onSave={(form) => void saveAlbum(form)}
        onCancel={cancel}
        saveLabel={saving ? "SAVING…" : album ? "SAVE CHANGES" : "SAVE TO COLLECTION"}
      />
      {saveError && <p role="alert" style={{ color: "#E87575", marginTop: 16 }}>{saveError}</p>}
    </div>
  );
}
