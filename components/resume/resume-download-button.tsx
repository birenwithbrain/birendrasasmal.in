"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from "framer-motion";

type DownloadStatus = "idle" | "downloading" | "done";
type View = "idle" | "busy" | "done";

const FILL = { type: "spring", visualDuration: 0.4, bounce: 0 } as const;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const DRAIN = { duration: 0.2, ease: EASE_OUT } as const;
const ICON_SWAP = { type: "spring", duration: 0.3, bounce: 0 } as const;
const SHIFT = { type: "spring", duration: 0.3, bounce: 0 } as const;
const FULL = 0.995;

export function ResumeDownloadButton() {
  const reduceMotion = useReducedMotion();
  const [status, setStatus] = useState<DownloadStatus>("idle");
  const [progress, setProgress] = useState(0);
  const [full, setFull] = useState(false);
  const [note, setNote] = useState("");
  const fill = useMotionValue(0);
  const cover = useMotionValue(1);
  const prevStatus = useRef<DownloadStatus>(status);
  const run = useRef<AnimationPlaybackControls | undefined>(undefined);
  const fade = useRef<AnimationPlaybackControls | undefined>(undefined);
  const controller = useRef<AbortController | null>(null);

  useEffect(() => {
    const prev = prevStatus.current;
    prevStatus.current = status;

    if (status === "idle") {
      if (prev === "downloading") {
        run.current?.stop();
        if (reduceMotion) fill.set(0);
        else run.current = animate(fill, 0, DRAIN);
      } else if (prev === "done") {
        fade.current = animate(cover, 0, {
          duration: reduceMotion ? 0 : 0.2,
          ease: EASE_OUT,
          onComplete: () => {
            fill.set(0);
            cover.set(1);
            setProgress(0);
            setFull(false);
          },
        });
      }
      return;
    }

    if (prev === "idle") {
      fade.current?.stop();
      run.current?.stop();
      cover.set(1);
      fill.set(0);
    }
    const target = status === "done" ? 1 : Math.min(Math.max(progress, 0), 1);
    if (reduceMotion) fill.set(target);
    else run.current = animate(fill, target, FILL);
  }, [status, progress, reduceMotion, fill, cover]);

  useEffect(
    () => () => {
      run.current?.stop();
      fade.current?.stop();
      controller.current?.abort();
    },
    [],
  );

  useMotionValueEvent(fill, "change", (value) => setFull(value >= FULL));

  const checked = status === "done" && (full || !!reduceMotion);

  useEffect(() => {
    if (!checked) return;
    const timer = window.setTimeout(() => setStatus("idle"), 1800);
    return () => window.clearTimeout(timer);
  }, [checked]);

  const uncovered = useTransform(fill, (value) => (1 - value) * 100);
  const clip = useMotionTemplate`inset(0 ${uncovered}% 0 0)`;
  const percent = useTransform(fill, (value) => `${Math.round(value * 100)}%`);

  const cancel = () => {
    controller.current?.abort();
    controller.current = null;
    setNote("Download cancelled");
    setStatus("idle");
  };

  const start = async () => {
    const abortController = new AbortController();
    controller.current = abortController;
    setProgress(0);
    setNote("Downloading");
    setStatus("downloading");

    try {
      const response = await fetch("/resume.pdf", { signal: abortController.signal });
      if (!response.ok) throw new Error("Resume download failed");

      const total = Number(response.headers.get("content-length")) || 0;
      const reader = response.body?.getReader();
      if (!reader) throw new Error("Download stream unavailable");

      const chunks: BlobPart[] = [];
      let received = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (abortController.signal.aborted) return;

        chunks.push(
          value.buffer.slice(
            value.byteOffset,
            value.byteOffset + value.byteLength,
          ) as ArrayBuffer,
        );
        received += value.byteLength;

        if (total > 0) setProgress(Math.min(received / total, 1));
      }

      if (abortController.signal.aborted) return;

      const blob = new Blob(chunks, { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "Birendra-Sasmal-Resume.pdf";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);

      controller.current = null;
      setProgress(1);
      setStatus("done");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      controller.current = null;
      setNote("Download failed. Please try again.");
      setProgress(0);
      setStatus("idle");
    }
  };

  const click = () => {
    if (status === "downloading") cancel();
    else if (status === "idle") void start();
  };

  const downloading = status === "downloading";
  const view: View = checked ? "done" : status === "idle" ? "idle" : "busy";

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-label={downloading ? "Cancel resume download" : "Download resume PDF"}
        aria-disabled={status === "done" || undefined}
        onClick={click}
        className={[
          "group relative isolate inline-flex h-12 w-[184px] max-w-full touch-manipulation items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white text-[15px] font-medium text-[#070B14] shadow-sm outline-hidden select-none",
          "transition-[scale] duration-150 ease-out active:scale-[0.96] motion-reduce:transition-none",
          "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-cyan-300",
          status === "done" ? "cursor-default" : "",
        ].join(" ")}
      >
        <Content
          view={view}
          cancellable={downloading}
          label="Download PDF"
          doneLabel="Downloaded"
          percent={percent}
          reduceMotion={reduceMotion}
        />
        <motion.span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center bg-[#070B14] text-white"
          style={{ clipPath: clip, opacity: cover }}
        >
          <Content
            view={view}
            cancellable={downloading}
            label="Download PDF"
            doneLabel="Downloaded"
            percent={percent}
            reduceMotion={reduceMotion}
          />
        </motion.span>
      </button>

      <span
        role="progressbar"
        aria-label="Resume download progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={downloading ? Math.round(progress * 100) : undefined}
        aria-hidden={!downloading}
        className="sr-only"
      />
      <span className="sr-only" aria-live="polite">
        {checked ? "Resume download complete" : note}
      </span>
    </span>
  );
}

function Content({
  view,
  cancellable,
  label,
  doneLabel,
  percent,
  reduceMotion,
}: {
  view: View;
  cancellable: boolean;
  label: string;
  doneLabel: string;
  percent: MotionValue<string>;
  reduceMotion: boolean | null;
}) {
  const busy = view === "busy";
  const glide = reduceMotion ? { duration: 0 } : SHIFT;

  return (
    <span aria-hidden className="flex items-center gap-2">
      <motion.span layout="position" transition={glide} className="grid">
        <motion.svg
          viewBox="0 0 24 24"
          className="col-start-1 row-start-1 size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={view === "done" ? hidden(reduceMotion) : shown}
          transition={ICON_SWAP}
        >
          <g
            className={[
              "transition-[translate] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
              busy ? "translate-y-[3.5px] duration-300" : "duration-200",
            ].join(" ")}
          >
            <path d="M12 3.75v10M7.75 9.5 12 13.75l4.25-4.25" />
          </g>
          <path d="M4.25 14.5v3.25c0 1.1.9 2 2 2h11.5c1.1 0 2-.9 2-2V14.5" />
        </motion.svg>
        <motion.svg
          viewBox="0 0 24 24"
          className="col-start-1 row-start-1 size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={view === "done" ? shown : hidden(reduceMotion)}
          transition={ICON_SWAP}
        >
          <path d="m5 12.5 4.5 4.5L19 7" />
        </motion.svg>
      </motion.span>

      <motion.span layout="position" transition={glide} className="relative">
        <Word visible={view === "idle"}>{label}</Word>
        <Word
          visible={busy}
          className={[
            "w-14 text-center tabular-nums",
            cancellable
              ? "group-hover:-translate-y-0.5 group-hover:opacity-0 group-hover:blur-[4px] group-focus-visible:-translate-y-0.5 group-focus-visible:opacity-0 group-focus-visible:blur-[4px]"
              : "",
          ].join(" ")}
        >
          <motion.span>{percent}</motion.span>
        </Word>
        <Word
          visible={false}
          className={[
            "w-14 text-center",
            cancellable
              ? "group-hover:translate-y-0 group-hover:opacity-100 group-hover:blur-[0px] group-focus-visible:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:blur-[0px]"
              : "",
          ].join(" ")}
        >
          Cancel
        </Word>
        <Word visible={view === "done"}>{doneLabel}</Word>
      </motion.span>
    </span>
  );
}

const shown = { scale: 1, opacity: 1, filter: "blur(0px)" };
const hidden = (reduceMotion: boolean | null) =>
  reduceMotion
    ? { scale: 1, opacity: 0, filter: "blur(0px)" }
    : { scale: 0.25, opacity: 0, filter: "blur(4px)" };

function Word({
  visible,
  className = "",
  children,
}: {
  visible: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={[
        "block whitespace-nowrap transition-[opacity,filter,translate] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-[opacity]",
        visible
          ? "relative translate-y-0 opacity-100 blur-[0px] duration-200"
          : "absolute top-0 left-0 translate-y-0.5 opacity-0 blur-[4px] duration-100 motion-reduce:translate-y-0 motion-reduce:blur-[0px]",
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
