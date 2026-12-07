"use client";

import FormatBadge from "@/components/formatBadge";
import { useAppData } from "@/components/appDataProvider";
import { Condition, CONDITIONS, Format, Priority, WishlistItem } from "@/types";
import { useState } from "react";
import { PixelHeart } from "@/icons";

const priorityColors: Record<Priority, string> = { low: '#91C9AD', medium: '#F2C66D', high: '#E87575' }

type WishlistForm = {
  title: string;
  artist: string;
  year: string;
  genre: string;
  format: Format;
  priority: Priority;
  targetPrice: string;
};

function wishlistToForm(item: WishlistItem): WishlistForm {
  return {
    title: item.title,
    artist: item.artist,
    year: String(item.year),
    genre: item.genre,
    format: item.format,
    priority: item.priority,
    targetPrice: String(item.targetPrice),
  };
}

export default function Wishlist() {
  const { wishlist, loading, error, refresh } = useAppData();

  const [moveId, setMoveId] = useState<number | null>(null)
  const [moveForm, setMoveForm] = useState({ format: 'vinyl' as Format, condition: 'Very Good' as Condition, price: '', date: new Date().toISOString().slice(0, 10) })
  const [moveError, setMoveError] = useState<string | null>(null)
  const [moving, setMoving] = useState(false)
  const [editId, setEditId] = useState<number | null>(null)
  const [editForm, setEditForm] = useState<WishlistForm | null>(null)
  const [editError, setEditError] = useState<string | null>(null)
  const [savingEdit, setSavingEdit] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const totalCost = wishlist.reduce((s, w) => s + w.targetPrice, 0)
  const highCount = wishlist.filter(w => w.priority === 'high').length

  const inputStyle = { width: '100%', height: 36, padding: '0 10px', fontSize: 13, borderRadius: 0 }

  const moveToCollection = async () => {
    if (moveId === null || moving) return

    const item = wishlist.find((entry) => entry.id === moveId)
    if (!item) {
      setMoveError("That wishlist item is no longer available.");
      return;
    }

    setMoving(true);
    setMoveError(null);
    try {
      const albumResponse = await fetch("/api/albums", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: item.title,
          artist: item.artist,
          year: item.year,
          genre: item.genre,
          format: moveForm.format,
          condition: moveForm.condition,
          rating: 0,
          purchasePrice: Number(moveForm.price) || 0,
          purchaseDate: moveForm.date,
          notes: "",
          tracks: [],
          color: item.color,
        }),
      });
      if (!albumResponse.ok) {
        const body: unknown = await albumResponse.json();
        const message =
          typeof body === "object" && body !== null && "error" in body &&
            typeof body.error === "string"
            ? body.error
            : `Could not add album (${albumResponse.status}).`;
        throw new Error(message);
      }

      const wishlistResponse = await fetch(`/api/wishlist/${moveId}`, { method: "DELETE" });
      if (!wishlistResponse.ok) {
        const body: unknown = await wishlistResponse.json();
        const message =
          typeof body === "object" && body !== null && "error" in body &&
            typeof body.error === "string"
            ? body.error
            : `Could not remove wishlist item (${wishlistResponse.status}).`;
        throw new Error(message);
      }

      setMoveId(null);
      await refresh();
    } catch (cause) {
      setMoveError(cause instanceof Error ? cause.message : "Could not move wishlist item.");
    } finally {
      setMoving(false);
    }
  };

  const saveWishlistEdit = async () => {
    if (editId === null || !editForm || savingEdit) return;

    setSavingEdit(true);
    setEditError(null);
    try {
      const response = await fetch(`/api/wishlist/${editId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      if (!response.ok) {
        const body: unknown = await response.json();
        const message =
          typeof body === "object" && body !== null && "error" in body &&
            typeof body.error === "string"
            ? body.error
            : `Could not update wishlist item (${response.status}).`;
        throw new Error(message);
      }

      setEditId(null);
      setEditForm(null);
      await refresh();
    } catch (cause) {
      setEditError(cause instanceof Error ? cause.message : "Could not update wishlist item.");
    } finally {
      setSavingEdit(false);
    }
  };

  const deleteWishlistItem = async () => {
    if (deleteId === null || deleting) return;

    setDeleting(true);
    setDeleteError(null);
    try {
      const response = await fetch(`/api/wishlist/${deleteId}`, { method: "DELETE" });
      if (!response.ok) {
        const body: unknown = await response.json();
        const message =
          typeof body === "object" && body !== null && "error" in body &&
            typeof body.error === "string"
            ? body.error
            : `Could not delete wishlist item (${response.status}).`;
        throw new Error(message);
      }

      setDeleteId(null);
      await refresh();
    } catch (cause) {
      setDeleteError(cause instanceof Error ? cause.message : "Could not delete wishlist item.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <p style={{ padding: 28, color: '#A69BC8' }}>LOADING YOUR WISHLIST…</p>;
  if (error) return <p role="alert" style={{ padding: 28, color: '#E87575' }}>Could not load your wishlist: {error}</p>;

  return (
    <div style={{ padding: '24px 28px 40px' }}>
      {/* Summary bar */}
      <div className="card-pixel" style={{ background: '#2a2845', padding: '16px 20px', marginBottom: 24, display: 'flex', gap: 32, alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 28 }}><PixelHeart size={28} color="#FFF2D5" />
          </span>
          <div>
            <div style={{ fontFamily: 'Press Start 2P', fontSize: 16, color: '#FFF2D5' }}>{wishlist.length}</div>
            <div style={{ fontSize: 12, color: '#A69BC8' }}>Total Items</div>
          </div>
        </div>
        <div style={{ width: 1, height: 40, background: 'rgba(166,155,200,0.15)' }} />
        <div>
          <div style={{ fontFamily: 'Press Start 2P', fontSize: 16, color: '#F2C66D' }}>${totalCost}</div>
          <div style={{ fontSize: 12, color: '#A69BC8' }}>Est. Total Cost</div>
        </div>
        <div style={{ width: 1, height: 40, background: 'rgba(166,155,200,0.15)' }} />
        <div>
          <div style={{ fontFamily: 'Press Start 2P', fontSize: 16, color: '#E87575' }}>{highCount}</div>
          <div style={{ fontSize: 12, color: '#A69BC8' }}>High Priority</div>
        </div>
        <a href="/discover" className="btn-pixel" onClick={() => { }} style={{ marginLeft: 'auto', background: '#F4A987', color: '#24243A', padding: '9px 16px' }}>+ ADD TO WISHLIST</a>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: 16 }}>
        {wishlist.map(w => (
          <div key={w.id} className="card-pixel" style={{ background: '#2a2845', overflow: 'hidden' }}>
            <div style={{ height: 8, background: priorityColors[w.priority] }} />
            <div style={{ padding: '14px 16px 16px' }}>
              <div className="flex items-start justify-between gap-2" style={{ marginBottom: 12 }}>
                <div style={{ width: 56, height: 56, background: w.color + '33', border: `2px solid ${w.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontFamily: 'Press Start 2P', fontSize: 12, color: w.color }}>{w.title[0]}</span>
                </div>
                <span style={{ fontFamily: 'Press Start 2P', fontSize: 6, padding: '2px 5px', background: priorityColors[w.priority] + '22', color: priorityColors[w.priority], border: `1px solid ${priorityColors[w.priority]}` }}>{w.priority.toUpperCase()}</span>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#FFF2D5', marginBottom: 2 }}>{w.title}</div>
              <div style={{ fontSize: 12, color: '#A69BC8', marginBottom: 8 }}>{w.artist} · {w.year}</div>
              <div className="flex items-center justify-between" style={{ marginBottom: 12 }}>
                <FormatBadge format={w.format} />
                <span style={{ fontSize: 13, color: '#F2C66D', fontWeight: 700 }}>~${w.targetPrice}</span>
              </div>
              <div className="flex gap-2" style={{ marginBottom: 8 }}>
                <button className="btn-pixel" onClick={() => { setEditId(w.id); setEditForm(wishlistToForm(w)); setEditError(null) }} style={{ background: '#F2C66D', color: '#24243A', padding: '7px 0', flex: 1, fontSize: 7 }}>EDIT</button>
                <button className="btn-pixel" onClick={() => { setDeleteId(w.id); setDeleteError(null) }} style={{ background: 'transparent', border: '2px solid #E87575', color: '#E87575', padding: '7px 0', flex: 1, fontSize: 7 }}>DELETE</button>
              </div>
              <button className="btn-pixel" onClick={() => { setMoveError(null); setMoveId(w.id) }} style={{ background: '#91C9AD', color: '#24243A', padding: '7px 0', width: '100%', fontSize: 7 }}>MOVE TO COLLECTION ▶</button>
            </div>
          </div>
        ))}
      </div>

      {/* Move modal */}
      {moveId && (() => {
        const item = wishlist.find(w => w.id === moveId)!
        return (
          <div className="modal-backdrop" style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
            <div className="card-pixel" style={{ background: '#2a2845', padding: '28px 32px', maxWidth: 420, width: '90%' }}>
              <div style={{ fontFamily: 'Press Start 2P', fontSize: 10, color: '#91C9AD', marginBottom: 8 }}>MOVE TO COLLECTION</div>
              <div style={{ fontSize: 14, color: '#FFF2D5', fontWeight: 700, marginBottom: 4 }}>{item.title}</div>
              <div style={{ fontSize: 12, color: '#A69BC8', marginBottom: 20 }}>{item.artist}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
                <div>
                  <label style={{ fontSize: 11, color: '#A69BC8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4, display: 'block' }}>Format</label>
                  <select className="input-pixel" style={inputStyle} value={moveForm.format} onChange={e => setMoveForm(f => ({ ...f, format: e.target.value as Format }))}>
                    <option value="vinyl">Vinyl</option><option value="cd">CD</option><option value="cassette">Cassette</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 11, color: '#A69BC8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4, display: 'block' }}>Condition</label>
                  <select className="input-pixel" style={inputStyle} value={moveForm.condition} onChange={e => setMoveForm(f => ({ ...f, condition: e.target.value as Condition }))}>
                    {(CONDITIONS as Condition[]).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 11, color: '#A69BC8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4, display: 'block' }}>Price ($)</label>
                  <input type="number" className="input-pixel" style={inputStyle} value={moveForm.price} onChange={e => setMoveForm(f => ({ ...f, price: e.target.value }))} />
                </div>
                <div>
                  <label style={{ fontSize: 11, color: '#A69BC8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4, display: 'block' }}>Purchase Date</label>
                  <input type="date" className="input-pixel" style={inputStyle} value={moveForm.date} onChange={e => setMoveForm(f => ({ ...f, date: e.target.value }))} />
                </div>
              </div>
              {moveError && <p role="alert" style={{ color: '#E87575', fontSize: 12, marginBottom: 12 }}>{moveError}</p>}
              <div className="flex gap-3">
                <button className="btn-pixel" onClick={() => void moveToCollection()} disabled={moving} style={{ background: '#91C9AD', color: '#24243A', padding: '10px 20px', flex: 1 }}>{moving ? "MOVING…" : "CONFIRM ▶"}</button>
                <button className="btn-pixel" onClick={() => { setMoveId(null); setMoveError(null) }} disabled={moving} style={{ background: 'transparent', border: '2px solid rgba(166,155,200,0.3)', color: '#A69BC8', padding: '10px 20px' }}>CANCEL</button>
              </div>
            </div>
          </div>
        )
      })()}

      {editId !== null && editForm && (
        <div className="modal-backdrop" style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, overflowY: 'auto', padding: 20 }}>
          <div className="card-pixel" style={{ background: '#2a2845', padding: '28px 32px', maxWidth: 480, width: '100%' }}>
            <div style={{ fontFamily: 'Press Start 2P', fontSize: 10, color: '#F2C66D', marginBottom: 20 }}>EDIT WISHLIST ITEM</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
              <label style={{ fontSize: 11, color: '#A69BC8', display: 'block' }}>Title
                <input className="input-pixel" style={inputStyle} value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} />
              </label>
              <label style={{ fontSize: 11, color: '#A69BC8', display: 'block' }}>Artist
                <input className="input-pixel" style={inputStyle} value={editForm.artist} onChange={(e) => setEditForm({ ...editForm, artist: e.target.value })} />
              </label>
              <label style={{ fontSize: 11, color: '#A69BC8', display: 'block' }}>Year
                <input type="number" min="0" max="9999" step="1" className="input-pixel" style={inputStyle} value={editForm.year} onChange={(e) => setEditForm({ ...editForm, year: e.target.value })} />
              </label>
              <label style={{ fontSize: 11, color: '#A69BC8', display: 'block' }}>Genre
                <input className="input-pixel" style={inputStyle} value={editForm.genre} onChange={(e) => setEditForm({ ...editForm, genre: e.target.value })} />
              </label>
              <label style={{ fontSize: 11, color: '#A69BC8', display: 'block' }}>Format
                <select className="input-pixel" style={inputStyle} value={editForm.format} onChange={(e) => setEditForm({ ...editForm, format: e.target.value as Format })}>
                  <option value="vinyl">Vinyl</option><option value="cd">CD</option><option value="cassette">Cassette</option>
                </select>
              </label>
              <label style={{ fontSize: 11, color: '#A69BC8', display: 'block' }}>Priority
                <select className="input-pixel" style={inputStyle} value={editForm.priority} onChange={(e) => setEditForm({ ...editForm, priority: e.target.value as Priority })}>
                  <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
                </select>
              </label>
              <label style={{ fontSize: 11, color: '#A69BC8', display: 'block', gridColumn: '1 / -1' }}>Target Price ($)
                <input type="number" min="0" step="0.01" className="input-pixel" style={inputStyle} value={editForm.targetPrice} onChange={(e) => setEditForm({ ...editForm, targetPrice: e.target.value })} />
              </label>
            </div>
            {editError && <p role="alert" style={{ color: '#E87575', fontSize: 12, marginBottom: 12 }}>{editError}</p>}
            <div className="flex gap-3">
              <button className="btn-pixel" onClick={() => void saveWishlistEdit()} disabled={savingEdit} style={{ background: '#91C9AD', color: '#24243A', padding: '10px 20px', flex: 1 }}>{savingEdit ? "SAVING…" : "SAVE CHANGES"}</button>
              <button className="btn-pixel" onClick={() => { setEditId(null); setEditForm(null) }} disabled={savingEdit} style={{ background: 'transparent', border: '2px solid rgba(166,155,200,0.3)', color: '#A69BC8', padding: '10px 20px' }}>CANCEL</button>
            </div>
          </div>
        </div>
      )}

      {deleteId !== null && (
        <div className="modal-backdrop" style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="card-pixel" style={{ background: '#2a2845', padding: '28px 32px', maxWidth: 380, width: '90%', textAlign: 'center' }}>
            <div style={{ fontFamily: 'Press Start 2P', fontSize: 10, color: '#E87575', marginBottom: 16 }}>DELETE WISHLIST ITEM?</div>
            <p style={{ color: '#A69BC8', fontSize: 14, marginBottom: 20 }}>
              Remove <strong style={{ color: '#FFF2D5' }}>{wishlist.find((item) => item.id === deleteId)?.title}</strong> from your wishlist?
            </p>
            {deleteError && <p role="alert" style={{ color: '#E87575', fontSize: 12, marginBottom: 12 }}>{deleteError}</p>}
            <div className="flex gap-3 justify-center">
              <button className="btn-pixel" onClick={() => setDeleteId(null)} disabled={deleting} style={{ background: 'transparent', border: '2px solid rgba(166,155,200,0.3)', color: '#A69BC8', padding: '9px 18px' }}>CANCEL</button>
              <button className="btn-pixel" onClick={() => void deleteWishlistItem()} disabled={deleting} style={{ background: '#E87575', color: '#FFF2D5', padding: '9px 18px' }}>{deleting ? "DELETING…" : "DELETE"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
