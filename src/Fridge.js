import { useCallback, useEffect, useRef, useState } from "react";
import { SUPABASE_URL, SUPABASE_ANON_KEY, FRIDGE_BUCKET } from "./fridgeConfig";
import "./Fridge.css";

export const fridgeEnabled = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

const PHOTO_SIZE = 720;
const MAX_NAME = 30;
const authHeaders = { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` };
const photoUrl = (path) => `${SUPABASE_URL}/storage/v1/object/public/${FRIDGE_BUCKET}/${path}`;

const randomId = () =>
  (window.crypto?.randomUUID?.() || `${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`)
    .replace(/[^A-Za-z0-9-]/g, "");

// Small, stable tilt per photo so the wall looks hand-pinned without jitter on re-render.
const tilt = (id) => {
  let hash = 0;
  for (const char of String(id)) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  return ((Math.abs(hash) % 61) - 30) / 10; // -3.0deg .. 3.0deg
};

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });

// Center-crops to a square and re-encodes as JPEG. Re-encoding also drops
// EXIF metadata, so visitors' GPS location never leaves their device.
const toSquareJpeg = (source, width, height, mirror) =>
  new Promise((resolve, reject) => {
    const side = Math.min(width, height);
    const canvas = document.createElement("canvas");
    canvas.width = PHOTO_SIZE;
    canvas.height = PHOTO_SIZE;
    const ctx = canvas.getContext("2d");
    if (mirror) {
      ctx.translate(PHOTO_SIZE, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(source, (width - side) / 2, (height - side) / 2, side, side, 0, 0, PHOTO_SIZE, PHOTO_SIZE);
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("encode"))), "image/jpeg", 0.85);
  });

const fileToJpeg = async (file) => {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    await img.decode();
    return await toSquareJpeg(img, img.naturalWidth, img.naturalHeight, false);
  } finally {
    URL.revokeObjectURL(url);
  }
};

async function listPhotos() {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/fridge_photos?select=id,path,name,created_at&order=created_at.desc&limit=300`,
    { headers: authHeaders },
  );
  if (!res.ok) throw new Error(`list ${res.status}`);
  return res.json();
}

async function pinPhoto(blob, name) {
  const path = `${Date.now()}-${randomId()}.jpg`;
  const upload = await fetch(`${SUPABASE_URL}/storage/v1/object/${FRIDGE_BUCKET}/${path}`, {
    method: "POST",
    headers: { ...authHeaders, "Content-Type": "image/jpeg", "x-upsert": "false" },
    body: blob,
  });
  if (!upload.ok) throw new Error(`upload ${upload.status}`);
  const insert = await fetch(`${SUPABASE_URL}/rest/v1/fridge_photos`, {
    method: "POST",
    headers: { ...authHeaders, "Content-Type": "application/json", Prefer: "return=representation" },
    body: JSON.stringify({ path, name: name || null }),
  });
  if (!insert.ok) throw new Error(`insert ${insert.status}`);
  const [row] = await insert.json();
  return row;
}

function Polaroid({ photo, src }) {
  return (
    <figure className="polaroid" style={{ "--tilt": `${tilt(photo.id)}deg` }}>
      <img src={src || photoUrl(photo.path)} alt={photo.name ? `Photo of ${photo.name}` : "Visitor photo"}
        loading="lazy" width={PHOTO_SIZE} height={PHOTO_SIZE} />
      <figcaption>
        <span className="polaroid-name">{photo.name || " "}</span>
        <span className="polaroid-date">{formatDate(photo.created_at)}</span>
      </figcaption>
    </figure>
  );
}

function Composer({ onPinned, onClose }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileRef = useRef(null);
  const [mode, setMode] = useState("choose"); // choose | camera | preview | saving
  const [blob, setBlob] = useState(null);
  const [preview, setPreview] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const cameraAvailable = Boolean(navigator.mediaDevices?.getUserMedia);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, []);

  useEffect(() => stopCamera, [stopCamera]);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  const acceptPhoto = (next) => {
    setBlob(next);
    setPreview(URL.createObjectURL(next));
    setMode("preview");
  };

  const openCamera = async () => {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 1280 } },
        audio: false,
      });
      streamRef.current = stream;
      setMode("camera");
      requestAnimationFrame(() => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      });
    } catch {
      setError("Couldn't open the camera. You can upload a photo instead.");
    }
  };

  const snap = async () => {
    const video = videoRef.current;
    if (!video?.videoWidth) return;
    const shot = await toSquareJpeg(video, video.videoWidth, video.videoHeight, true);
    stopCamera();
    acceptPhoto(shot);
  };

  const pickFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setError("");
    try {
      acceptPhoto(await fileToJpeg(file));
    } catch {
      setError("That file couldn't be read as an image.");
    }
  };

  const retake = () => {
    setBlob(null);
    setPreview("");
    setMode("choose");
  };

  const pin = async () => {
    if (!blob) return;
    setMode("saving");
    setError("");
    try {
      const row = await pinPhoto(blob, name.trim().slice(0, MAX_NAME));
      onPinned(row);
    } catch {
      setError("Couldn't pin it. Try again in a moment.");
      setMode("preview");
    }
  };

  return (
    <div className="fridge-composer">
      {mode === "choose" && (
        <div className="fridge-actions">
          {cameraAvailable && <button type="button" className="fridge-button primary" onClick={openCamera}>Take a selfie</button>}
          <button type="button" className="fridge-button" onClick={() => fileRef.current?.click()}>Upload a photo</button>
          <button type="button" className="fridge-link" onClick={onClose}>Cancel</button>
        </div>
      )}

      {mode === "camera" && (
        <div className="fridge-stage">
          <div className="fridge-viewfinder"><video ref={videoRef} autoPlay playsInline muted /></div>
          <div className="fridge-actions">
            <button type="button" className="fridge-button primary" onClick={snap}>Snap</button>
            <button type="button" className="fridge-link" onClick={() => { stopCamera(); setMode("choose"); }}>Back</button>
          </div>
        </div>
      )}

      {(mode === "preview" || mode === "saving") && (
        <div className="fridge-stage">
          <Polaroid photo={{ id: "preview", name, created_at: new Date().toISOString() }} src={preview} />
          <label className="fridge-name">
            <span>Your name (optional)</span>
            <input type="text" value={name} maxLength={MAX_NAME} autoComplete="given-name"
              onChange={(event) => setName(event.target.value)} disabled={mode === "saving"} />
          </label>
          <div className="fridge-actions">
            <button type="button" className="fridge-button primary" onClick={pin} disabled={mode === "saving"}>
              {mode === "saving" ? "Pinning…" : "Pin it to the fridge"}
            </button>
            <button type="button" className="fridge-link" onClick={retake} disabled={mode === "saving"}>Retake</button>
          </div>
          <p className="fridge-fineprint">Your photo will be public on this page.</p>
        </div>
      )}

      {error && <p className="fridge-error" role="status">{error}</p>}
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickFile} />
    </div>
  );
}

export default function Fridge() {
  const [photos, setPhotos] = useState([]);
  const [status, setStatus] = useState("loading");
  const [composing, setComposing] = useState(false);

  useEffect(() => {
    let live = true;
    listPhotos()
      .then((rows) => { if (live) { setPhotos(rows); setStatus("ready"); } })
      .catch(() => { if (live) setStatus("error"); });
    return () => { live = false; };
  }, []);

  const handlePinned = (row) => {
    setPhotos((current) => [row, ...current]);
    setComposing(false);
  };

  return (
    <section className="block fridge-block" id="fridge" aria-labelledby="fridge-title">
      <p className="section-label">Guestbook</p>
      <div className="fridge-head">
        <div>
          <h3 id="fridge-title">The fridge</h3>
          <p className="fridge-intro">
            A friend used to take a Polaroid of everyone who came over and stick it on his fridge.
            This is mine. Stopped by? Leave a photo.
          </p>
        </div>
        {!composing && (
          <button type="button" className="fridge-button primary" onClick={() => setComposing(true)}>Add yours</button>
        )}
      </div>

      {composing && <Composer onPinned={handlePinned} onClose={() => setComposing(false)} />}

      {status === "error" && <p className="fridge-empty">The fridge couldn't be loaded right now.</p>}
      {status === "ready" && photos.length === 0 && <p className="fridge-empty">Nobody's on the fridge yet. Be the first.</p>}
      {photos.length > 0 && (
        <div className="fridge-wall">
          {photos.map((photo) => (
            <Polaroid key={photo.id} photo={photo} />
          ))}
        </div>
      )}
    </section>
  );
}
