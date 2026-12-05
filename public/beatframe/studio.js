"use strict";
const byId = id => document.getElementById(id);
const canvas = byId("visual");
const ctx = canvas.getContext("2d");
const audio = byId("audio");
const file = byId("file");
const render = byId("render");
const download = byId("download");
const style = byId("style");
const palette = byId("palette");
const energy = byId("energy");
const status = message => { byId("status").textContent = message; };
const palettes = { ember: [12, 48], ice: [183, 234], violet: [265, 325] };
const bands = new Uint8Array(512);
const mime = window.MediaRecorder && canvas.captureStream &&
  ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=vp9,opus", "video/mp4"]
    .find(type => MediaRecorder.isTypeSupported(type));
let context, analyser, audioOutput, recording, sourceUrl, filename, ready = false;

function resetDownload() {
  if (download.hasAttribute("href")) URL.revokeObjectURL(download.href);
  download.removeAttribute("href");
  download.hidden = true;
}

function paint() {
  if (analyser) analyser.getByteFrequencyData(bands);
  const [warm, cool] = palettes[palette.value];
  const time = audio.currentTime || 0;
  const gain = Number(energy.value);
  const bass = bands.slice(1, 7).reduce((a, b) => a + b, 0) / (6 * 255) * gain;
  const { width, height } = canvas;
  ctx.fillStyle = "#090c12";
  ctx.fillRect(0, 0, width, height);
  ctx.save();
  ctx.translate(width / 2, height / 2);
  if (style.value === "spectrum") {
    for (let i = 0; i < 64; i++) {
      const frequency = Math.round(2 ** (i / 7));
      const amplitude = bands[Math.min(511, frequency)] / 255;
      const bar = 12 + 24 * Math.sin(i / 64 * Math.PI) + amplitude * gain * 144;
      ctx.fillStyle = 'hsl(' + (warm + (cool - warm) * i / 64) + ' 90% 64%)';
      ctx.fillRect(i * 17 - 540, -bar, 11, bar * 2);
    }
  } else {
    const tunnel = style.value === "tunnel";
    for (let i = 0; i < 28; i++) {
      const depth = ((i / 28 + time * .10) % 1);
      const radius = (18 + depth ** 2.3 * 840) * (1 + bass * .13);
      const angle = depth * 1.8 + .16 * time;
      ctx.beginPath();
      if (tunnel) {
        for (let side = 0; side < 6; side++) {
          const theta = angle + side * Math.PI / 3;
          const x = radius * Math.cos(theta), y = radius * Math.sin(theta);
          if (side === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
      } else {
        ctx.ellipse(Math.sin(angle * 2) * depth * 100, 0, radius, radius * .66, angle, 0, 2 * Math.PI);
      }
      ctx.strokeStyle = 'hsla(' + (warm + depth * (cool - warm)) + ' 98% 65% / ' + (.16 + depth * .8) + ')';
      ctx.lineWidth = 1 + depth * 3 + bands[i * 3] / 90 * gain;
      ctx.stroke();
    }
  }
  ctx.restore();
}

let frame;
function queuePaint() {
  cancelAnimationFrame(frame);
  function tick() {
    paint();
    if (!audio.paused && !audio.ended) frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
}

function startAudioGraph() {
  if (!context) {
    context = new AudioContext();
    analyser = context.createAnalyser();
    analyser.fftSize = 1024;
    audioOutput = context.createMediaStreamDestination();
    const source = context.createMediaElementSource(audio);
    source.connect(analyser);
    analyser.connect(context.destination);
    analyser.connect(audioOutput);
  }
  return context.resume();
}

function setBusy(busy) {
  file.disabled = busy;
  byId("design").disabled = busy;
  byId("cancel").hidden = !busy;
  audio.controls = !busy;
  render.disabled = busy || !ready || !mime;
}

function loadTrack(url, name) {
  audio.pause();
  ready = false;
  setBusy(false);
  resetDownload();
  if (sourceUrl?.startsWith("blob:")) URL.revokeObjectURL(sourceUrl);
  filename = name.replace(/\.[^.]+$/, "") || "beatframe";
  byId("track").textContent = name;
  sourceUrl = url;
  audio.src = sourceUrl;
  status("Loading audio…");
  paint();
}

file.addEventListener("change", () => {
  const selected = file.files[0];
  if (selected) loadTrack(URL.createObjectURL(selected), selected.name);
});

audio.addEventListener("loadedmetadata", () => {
  ready = Number.isFinite(audio.duration) && audio.duration > 0;
  setBusy(false);
  status(!ready ? "Try a WAV or MP3 with a known duration." : mime ?
    "Play to preview, then export the full track." :
    "Preview available. For MP4 export, open this page in current Chrome or Safari.");
});
audio.addEventListener("error", () => {
  ready = false;
  if (recording) stopExport("Audio playback failed during export.");
  else { setBusy(false); status("Could not read this audio. Try a WAV or MP3."); }
});
audio.addEventListener("play", () => {
  startAudioGraph().catch(() => status("Could not start the audio. Pause and try again."));
  queuePaint();
});
audio.addEventListener("seeked", queuePaint);
byId("design").addEventListener("input", paint);
byId("direction").addEventListener("submit", event => {
  event.preventDefault();
  const request = byId("request").value.toLowerCase();
  const words = request.match(/[a-z]+/g) || [];
  const pattern = [...style.options].find(option => words.includes(option.value));
  const colors = Object.keys(palettes).find(name => words.includes(name));
  const delta = /more reactive|harder|stronger/.test(request) ? .25 :
    /less reactive|softer|gentler/.test(request) ? -.25 : 0;
  if (!pattern && !colors && !delta) {
    status("Use tunnel, rings, spectrum, ember, ice, violet, more reactive or less reactive.");
    return;
  }
  if (pattern) style.value = pattern.value;
  if (colors) palette.value = colors;
  energy.value = Number(energy.value) + delta;
  paint();
  status("Applied " + style.value + " in " + palette.value + " at " + energy.value + "× reactivity.");
});

function stopExport(reason) {
  if (!recording) return;
  if (reason) recording.reason = reason;
  audio.pause();
  if (recording.recorder.state !== "inactive") recording.recorder.stop();
}

render.addEventListener("click", async () => {
  if (render.disabled) return;
  audio.pause();
  setBusy(true);
  resetDownload();
  let stream;
  try {
    await startAudioGraph();
    stream = canvas.captureStream(30);
    stream.addTrack(audioOutput.stream.getAudioTracks()[0]);
    const recorder = new MediaRecorder(stream, {mimeType: mime, videoBitsPerSecond: 4500000});
    const job = { recorder, reason: "" };
    recording = job;
    const chunks = [];
    recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
    recorder.onerror = () => stopExport("Export failed. Try again or use a shorter track.");
    recorder.onstop = () => {
      stream.getVideoTracks().forEach(track => track.stop());
      recording = null;
      setBusy(false);
      if (job.reason || !chunks.length) { status(job.reason || "No video was recorded."); return; }
      download.href = URL.createObjectURL(new Blob(chunks, {type: "video/mp4"}));
      download.download = filename + "-beatframe.mp4";
      download.hidden = false;
      status("Your MP4 is ready.");
    };
    audio.currentTime = 0;
    paint();
    recorder.start(1000);
    await audio.play();
    status("Exporting in real time. Keep this tab visible.");
  } catch {
    if (recording && recording.recorder.state !== "inactive") stopExport("Export could not start. Try again.");
    else {
      stream?.getVideoTracks().forEach(track => track.stop());
      recording = null;
      setBusy(false);
      status("Could not start MP4 encoding. Try current Chrome or Safari.");
    }
  }
});

audio.addEventListener("ended", () => stopExport());
audio.addEventListener("timeupdate", () => {
  if (recording && !recording.reason) status("Exporting " + Math.floor(100 * audio.currentTime / audio.duration) + "% · Keep this tab visible.");
});
byId("cancel").addEventListener("click", () => stopExport("Export canceled."));
document.addEventListener("visibilitychange", () => {
  if (document.hidden && recording) stopExport("Export interrupted. Keep the studio visible and try again.");
});
loadTrack("pluko-aspring-118.mp3", "pluko_aspring 118[pluko]");
