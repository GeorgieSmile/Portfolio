"use client";

import { useEffect, useRef, useState } from "react";
import { voiceDemo } from "@/data/profile";

// The quickest proof on the first screen: one button plays the reference voice, then the clip the
// fine-tuned model cloned from it. Nothing plays until it is pressed. The full demo, with the waveforms,
// scripts and a second clip, is on the Thai speech page.
const [reference, clone] = voiceDemo.samples;

type Stage = "idle" | "reference" | "clone";

export default function HeroVoice() {
  const [stage, setStage] = useState<Stage>("idle");
  const refAudio = useRef<HTMLAudioElement>(null);
  const cloneAudio = useRef<HTMLAudioElement>(null);

  const stop = () => {
    for (const a of [refAudio.current, cloneAudio.current]) {
      if (!a) continue;
      a.pause();
      a.currentTime = 0;
    }
    setStage("idle");
  };

  const toggle = () => {
    if (stage !== "idle") return stop();
    setStage("reference");
    refAudio.current?.play().catch(stop);
  };

  // The reference hands over to the clone; the clone ends the sequence
  useEffect(() => {
    const r = refAudio.current;
    const c = cloneAudio.current;
    if (!r || !c) return;
    const toClone = () => {
      setStage("clone");
      c.play().catch(() => setStage("idle"));
    };
    const done = () => setStage("idle");
    r.addEventListener("ended", toClone);
    c.addEventListener("ended", done);
    return () => {
      r.removeEventListener("ended", toClone);
      c.removeEventListener("ended", done);
    };
  }, []);

  const playing = stage !== "idle";
  return (
    <div id="audio" className="flex items-center gap-4">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        className="button shrink-0 size-12 justify-center rounded-full"
        aria-label={playing ? "Stop the voice demo" : "Play the voice demo: the reference voice, then my model's clone of it"}
      >
        {playing ? (
          <svg aria-hidden viewBox="0 0 16 16" className="size-4">
            <rect x="3" y="3" width="10" height="10" rx="1" fill="currentColor" />
          </svg>
        ) : (
          <svg aria-hidden viewBox="0 0 16 16" className="size-4 translate-x-px">
            <path d="M4 2.5v11l9.5-5.5z" fill="currentColor" />
          </svg>
        )}
      </button>
      <div className="min-w-0">
        <p className="text-body" aria-live="polite">
          {stage === "idle" && "Hear it: a reference voice, then my model cloning it"}
          {stage === "reference" && "Playing the reference voice…"}
          {stage === "clone" && "Playing my model's clone, reading new text…"}
        </p>
        <a href="/work/thai-speech#listen" className="link press text-small text-muted">
          Full demo and how it was made →
        </a>
      </div>
      <audio ref={refAudio} src={reference.src} preload="none" />
      <audio ref={cloneAudio} src={clone.src} preload="none" />
    </div>
  );
}
