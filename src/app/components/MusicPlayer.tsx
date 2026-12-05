'use client';

import { useEffect, useRef, useState } from 'react';

type Track = {
  id: string;
  title: string;
  src: string;
  description?: string;
  year?: string;
  tags?: string[];
};

type MusicPlayerProps = {
  tracks: Track[];
};

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remainder}`;
}

export default function MusicPlayer({ tracks }: MusicPlayerProps) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [playbackError, setPlaybackError] = useState('');
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  const currentTrack = tracks[currentTrackIndex];

  const startPlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (typeof window.AudioContext !== 'undefined' && !audioContextRef.current) {
        const audioContext = new window.AudioContext();
        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 128;
        const source = audioContext.createMediaElementSource(audio);
        source.connect(analyser);
        analyser.connect(audioContext.destination);
        audioContextRef.current = audioContext;
        analyserRef.current = analyser;
      }

      const resumeAudioContext = audioContextRef.current?.state === 'suspended'
        ? audioContextRef.current.resume()
        : Promise.resolve();
      const playback = audio.play();
      await Promise.all([resumeAudioContext, playback]);
      setPlaybackError('');
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setPlaybackError('Playback could not be started. Please try again.');
    }
  };

  const selectTrack = (index: number) => {
    const audio = audioRef.current;
    if (!audio || index === currentTrackIndex) {
      void startPlayback();
      return;
    }

    audio.src = tracks[index].src;
    setCurrentTrackIndex(index);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setPlaybackError('');
    void startPlayback();
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = volume;
  }, [volume]);

  useEffect(() => () => {
    audioRef.current?.pause();
    const audioContext = audioContextRef.current;
    if (audioContext && audioContext.state !== 'closed') void audioContext.close();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    let animationFrame = 0;
    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const pixelRatio = window.devicePixelRatio || 1;
      const pixelWidth = Math.round(width * pixelRatio);
      const pixelHeight = Math.round(height * pixelRatio);

      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);

      if (!isPlaying) return;

      const analyser = analyserRef.current;
      const values = new Uint8Array(analyser?.frequencyBinCount ?? 48);
      analyser?.getByteFrequencyData(values);

      const barCount = 48;
      const gap = 3;
      const barWidth = Math.max(2, (width - gap * (barCount - 1)) / barCount);
      const gradient = context.createLinearGradient(0, height, 0, 0);
      gradient.addColorStop(0, '#f97316');
      gradient.addColorStop(1, '#facc15');
      context.fillStyle = gradient;

      for (let index = 0; index < barCount; index += 1) {
        const energy = analyser
          ? values[Math.floor((index / barCount) * values.length)] / 255
          : 0.08 + Math.abs(Math.sin(index * 0.55)) * 0.12;
        const barHeight = Math.max(3, energy * height * 0.88);
        const x = index * (barWidth + gap);
        context.fillRect(x, (height - barHeight) / 2, barWidth, barHeight);
      }

      if (isPlaying) animationFrame = window.requestAnimationFrame(draw);
    };

    draw();
    return () => window.cancelAnimationFrame(animationFrame);
  }, [isPlaying]);

  if (!currentTrack) return null;

  const description = currentTrack.description?.trim();
  const year = currentTrack.year?.trim();
  const tags = currentTrack.tags?.filter(tag => tag.trim()) ?? [];

  return (
    <div className="overflow-hidden border border-gray-200 bg-gray-50 shadow-sm">
      <div className="grid md:grid-cols-[1.4fr_0.8fr]">
        <div className="bg-[#111827] p-5 text-white md:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-300">
                {isPlaying ? 'Now playing' : 'Ready to play'}
              </p>
              <h3 className="mt-2 text-2xl font-semibold">{currentTrack.title}</h3>
              {description && <p className="mt-1 text-sm text-gray-300">{description}</p>}
              {(year || tags.length > 0) && (
                <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-gray-300">
                  {year && <span className="border border-white/20 px-2 py-1">{year}</span>}
                  {tags.map((tag, index) => (
                    <span key={`${tag}-${index}`} className="border border-white/20 px-2 py-1">{tag}</span>
                  ))}
                </div>
              )}
            </div>
            <span className="rounded-full border border-white/20 px-3 py-1 text-xs text-gray-300">
              {String(currentTrackIndex + 1).padStart(2, '0')} / {String(tracks.length).padStart(2, '0')}
            </span>
          </div>

          <canvas
            ref={canvasRef}
            className="mt-6 h-32 w-full"
            aria-hidden="true"
          />

          <audio
            ref={audioRef}
            src={currentTrack.src}
            crossOrigin="anonymous"
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={event => {
              if (event.currentTarget.paused) setIsPlaying(false);
            }}
            onTimeUpdate={event => setCurrentTime(event.currentTarget.currentTime)}
            onLoadedMetadata={event => setDuration(event.currentTarget.duration)}
            onEnded={event => {
              if (event.currentTarget.ended) setIsPlaying(false);
            }}
            onError={() => {
              setIsPlaying(false);
              setPlaybackError('This audio file could not be loaded.');
            }}
          />

          <div className="mt-2 flex items-center gap-3">
            <span className="w-10 text-right text-xs tabular-nums text-gray-400">{formatTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max={duration || 0}
              step="0.1"
              value={Math.min(currentTime, duration || 0)}
              onChange={event => {
                const time = Number(event.currentTarget.value);
                if (audioRef.current) audioRef.current.currentTime = time;
                setCurrentTime(time);
              }}
              aria-label="Seek through track"
              className="h-1.5 flex-1 cursor-pointer accent-orange-400"
            />
            <span className="w-10 text-xs tabular-nums text-gray-400">{formatTime(duration)}</span>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectTrack((currentTrackIndex - 1 + tracks.length) % tracks.length)}
                aria-label="Previous track"
                className="rounded-full p-2 text-gray-300 transition hover:bg-white/10 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M6 5h2v14H6zm12 0v14L9 12z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (isPlaying) audioRef.current?.pause();
                  else void startPlayback();
                }}
                aria-label={isPlaying ? 'Pause track' : 'Play track'}
                className="rounded-full bg-orange-400 p-3 text-gray-950 transition hover:bg-orange-300"
              >
                {isPlaying ? (
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                    <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                onClick={() => selectTrack((currentTrackIndex + 1) % tracks.length)}
                aria-label="Next track"
                className="rounded-full p-2 text-gray-300 transition hover:bg-white/10 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M16 5h2v14h-2zM6 5v14l9-7z" />
                </svg>
              </button>
            </div>

            <label className="flex items-center gap-2 text-gray-400">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M3 9v6h4l5 4V5L7 9zm13.5 3a3.5 3.5 0 0 0-2-3.16v6.31a3.5 3.5 0 0 0 2-3.15M14.5 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54" />
              </svg>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={event => setVolume(Number(event.currentTarget.value))}
                aria-label="Volume"
                className="w-20 cursor-pointer accent-orange-400"
              />
            </label>
          </div>
          {playbackError && <p role="status" className="mt-4 text-sm text-orange-200">{playbackError}</p>}
        </div>

        <div className="p-5 md:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h4 className="text-sm font-semibold uppercase tracking-[0.16em] text-gray-700">Playlist</h4>
            <span className="text-xs text-gray-500">{tracks.length} tracks</span>
          </div>
          <ol className="space-y-1">
            {tracks.map((track, index) => {
              const isCurrentTrack = index === currentTrackIndex;
              return (
                <li key={track.id}>
                  <button
                    type="button"
                    onClick={() => selectTrack(index)}
                    aria-current={isCurrentTrack ? 'true' : undefined}
                    className={`flex w-full items-center gap-3 rounded-sm px-3 py-3 text-left transition ${
                      isCurrentTrack ? 'bg-orange-50 text-gray-950' : 'text-gray-700 hover:bg-white'
                    }`}
                  >
                    <span className="w-6 text-xs tabular-nums text-gray-400">
                      {isCurrentTrack && isPlaying ? '♫' : String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm font-medium">{track.title}</span>
                    {isCurrentTrack && (
                      <span className="text-xs font-medium uppercase tracking-wide text-orange-600">
                        {isPlaying ? 'Playing' : 'Selected'}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
