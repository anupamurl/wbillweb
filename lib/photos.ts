'use client';

import { deleteObject, getBlob, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { firebaseStorage } from './firebase';
import type { BillPhoto } from './models';

/**
 * Item photos on bills (business plan, sections 2 and 9). Mirrors
 * wbillmobile/lib/core/photos.dart and storage.rules.
 *
 *   · At most 3 per bill (the plan limits how many a shop may add).
 *   · Resized on the device to 600 px on the long side and re-encoded as
 *     WebP (JPEG where the browser can't make WebP), aiming for ~30 KB.
 *     Re-encoding through a canvas drops all metadata, including location.
 *   · Never above 60 KB: storage.rules rejects anything larger.
 *   · Stored in Firebase Storage, never in Firestore.
 */

export const MAX_PHOTOS_PER_BILL = 3;
export const MAX_PHOTO_BYTES = 60 * 1024;
const TARGET_BYTES = 30 * 1024;
const LONG_SIDE = 600;

export class PhotoError extends Error {}

export type PreparedPhoto = { blob: Blob; type: 'image/webp' | 'image/jpeg'; previewUrl: string };

function loadImage(file: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new PhotoError('That file is not a photo we can read. Try a JPG or PNG.'));
    };
    img.src = url;
  });
}

function toBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

/** Shrinks and re-encodes a photo the shop picked. Throws PhotoError if it can't get it under 60 KB. */
export async function preparePhoto(file: File): Promise<PreparedPhoto> {
  if (!file.type.startsWith('image/')) throw new PhotoError('Please choose a photo.');
  const img = await loadImage(file);

  let side = LONG_SIDE;
  for (let attempt = 0; attempt < 3; attempt++, side = Math.round(side * 0.8)) {
    const scale = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new PhotoError('This browser cannot prepare photos.');
    ctx.fillStyle = '#FFFFFF'; // transparent PNGs become white, not black, as JPEG
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    for (const quality of [0.72, 0.6, 0.5, 0.4]) {
      // Safari can't encode WebP and silently returns PNG: fall back to JPEG.
      let blob = await toBlob(canvas, 'image/webp', quality);
      let type: PreparedPhoto['type'] = 'image/webp';
      if (!blob || blob.type !== 'image/webp') {
        blob = await toBlob(canvas, 'image/jpeg', quality);
        type = 'image/jpeg';
      }
      if (blob && (blob.size <= TARGET_BYTES || (quality === 0.4 && blob.size <= MAX_PHOTO_BYTES))) {
        return { blob, type, previewUrl: URL.createObjectURL(blob) };
      }
    }
  }
  throw new PhotoError('This photo is too detailed to send small enough. Try a closer, simpler photo.');
}

/** Uploads a bill's photos (before the bill is saved, so the bill can carry their URLs). */
export async function uploadBillPhotos(shopId: string, billId: string, photos: PreparedPhoto[]): Promise<BillPhoto[]> {
  const storage = firebaseStorage();
  const uploaded: BillPhoto[] = [];
  try {
    for (const [i, p] of photos.slice(0, MAX_PHOTOS_PER_BILL).entries()) {
      const path = `shops/${shopId}/bills/${billId}/${i}.${p.type === 'image/webp' ? 'webp' : 'jpg'}`;
      const r = ref(storage, path);
      await uploadBytes(r, p.blob, { contentType: p.type, cacheControl: 'private, max-age=31536000' });
      uploaded.push({ path, url: await getDownloadURL(r) });
    }
  } catch (e) {
    await deleteBillPhotos(uploaded);
    throw e;
  }
  return uploaded;
}

/** Best-effort removal, e.g. when the bill itself could not be saved. */
export async function deleteBillPhotos(photos: BillPhoto[]): Promise<void> {
  const storage = firebaseStorage();
  await Promise.all(photos.map((p) => deleteObject(ref(storage, p.path)).catch(() => {})));
}

/**
 * Photos of bills made in this browser session, kept so the PDF can embed
 * them without downloading them again.
 */
const sessionPhotos = new Map<string, Blob>();

export function rememberPhotoBlobs(photos: BillPhoto[], blobs: Blob[]) {
  photos.forEach((p, i) => blobs[i] && sessionPhotos.set(p.path, blobs[i]));
}

/**
 * A bill photo as a JPEG data URL for the PDF, with its aspect ratio.
 * Photos from earlier sessions are downloaded through Storage, which needs
 * the bucket's CORS setting (see web/storage-cors.json). Returns null when
 * a photo can't be loaded, so a missing photo never stops the bill.
 */
export async function photoForPdf(photo: BillPhoto): Promise<{ data: string; ratio: number } | null> {
  try {
    const blob = sessionPhotos.get(photo.path) ?? (await getBlob(ref(firebaseStorage(), photo.path)));
    const img = await loadImage(blob);
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);
    return { data: canvas.toDataURL('image/jpeg', 0.85), ratio: img.naturalWidth / img.naturalHeight };
  } catch {
    return null;
  }
}
