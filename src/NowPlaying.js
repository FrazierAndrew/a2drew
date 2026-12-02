import { useEffect, useRef, useState } from "react";
import "./NowPlaying.css";

const track = {
  title: "The Color of Nothing",
  artist: "ford.",
  artwork: "/now-playing.jpg",
  audio: "/now-playing.mp3",
  spotify: "https://open.spotify.com/track/7AxFLOKzAkxhkWKXZC7WVM",
};

const formatTime = (value) => {
  const seconds = Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
};

export default function NowPlaying() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    return () => { if (audio) audio.pause(); };
  }, []);

  const readDuration = (event) => {
    const length = event.currentTarget.duration;
    setDuration(Number.isFinite(length) && length > 0 ? length : 0);
  };

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    setFailed(false);
    try {
      if (audio.error) audio.load();
      await audio.play();
    } catch (error) {
      // A pause during a pending play is an ordinary interaction.
      if (error.name !== "AbortError") setFailed(true);
      setPlaying(false);
    }
  };

  const seek = (event) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const time = Math.min(duration, Math.max(0, Number(event.target.value)));
    audio.currentTime = time;
    setElapsed(time);
  };

  const played = duration ? Math.min(100, (elapsed / duration) * 100) : 0;
  const started = playing || elapsed > 0;

  return (
    <section className={`np${playing ? " is-playing" : ""}`} aria-label="Music player">
      <button className="np-art" type="button" onClick={toggle}
        aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}>
        <img src={track.artwork} alt="" width="44" height="44" />
        <span className="np-glyph" aria-hidden="true">
          {playing ? (
            <svg viewBox="0 0 12 12" width="12" height="12"><path d="M3 2h2v8H3zm4 0h2v8H7z" fill="currentColor" /></svg>
          ) : (
            <svg viewBox="0 0 12 12" width="12" height="12"><path d="M3.5 2 10 6l-6.5 4Z" fill="currentColor" /></svg>
          )}
        </span>
      </button>
      <div className="np-meta">
        <div className="np-line">
          <a className="np-title" href={track.spotify} target="_blank" rel="noopener noreferrer">
            {track.title}
          </a>
          <span className="np-time" aria-hidden="true">
            {started ? formatTime(elapsed) : formatTime(duration)}
          </span>
        </div>
        <span className="np-artist">{track.artist}</span>
        <input className="np-seek" type="range" min="0" max={duration || 1}
          step="0.1" value={Math.min(elapsed, duration || 1)} disabled={!duration || failed}
          onChange={seek} aria-label="Playback position"
          aria-valuetext={`${formatTime(elapsed)} of ${formatTime(duration)}`}
          style={{ "--played": `${played}%` }} />
        {failed && <p className="np-error" role="status">Audio unavailable. <a href={track.spotify}
          target="_blank" rel="noopener noreferrer">Spotify</a></p>}
      </div>
      <audio ref={audioRef} src={track.audio} preload="metadata"
        onLoadedMetadata={readDuration} onDurationChange={readDuration}
        onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)}
        onPlay={() => { setPlaying(true); setFailed(false); }}
        onPause={() => setPlaying(false)}
        onEnded={(event) => { setPlaying(false); setElapsed(0); event.currentTarget.currentTime = 0; }}
        onError={() => { setPlaying(false); setFailed(true); }} />
    </section>
  );
}
