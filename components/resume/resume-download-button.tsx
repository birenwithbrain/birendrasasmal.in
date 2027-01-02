"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

type Status = "idle" | "downloading" | "done";

export function ResumeDownloadButton() {
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState(0);
  const controller = useRef<AbortController | null>(null);
  const fill = useSpring(0, { stiffness: 120, damping: 24 });
  const width = useTransform(fill, (value) => `${value * 100}%`);

  const reset = useCallback(() => {
    setStatus("idle");
    setProgress(0);
    fill.set(0);
    controller.current = null;
  }, [fill]);

  useEffect(() => {
    if (status !== "done") return;
    const timer = window.setTimeout(reset, 1800);
    return () => window.clearTimeout(timer);
  }, [status, reset]);

  useEffect(() => () => controller.current?.abort(), []);

  const download = async () => {
    if (status === "downloading") {
      controller.current?.abort();
      reset();
      return;
    }
    if (status !== "idle") return;

    const abortController = new AbortController();
    controller.current = abortController;
    setStatus("downloading");
    setProgress(0);
    fill.set(0);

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
        chunks.push(value.buffer.slice(value.byteOffset, value.byteOffset + value.byteLength) as ArrayBuffer);
        received += value.length;
        if (total > 0) {
          const next = Math.min(received / total, 1);
          setProgress(next);
          fill.set(next);
        }
      }

      const blob = new Blob(chunks, { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "Birendra-Sasmal-Resume.pdf";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      setProgress(1);
      fill.set(1);
      setStatus("done");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      reset();
    }
  };

  const label = status === "done" ? "Downloaded" : status === "downloading" ? "Downloading" : "Download PDF";

  return (
    <button
      type="button"
      onClick={download}
      aria-label={status === "downloading" ? "Cancel resume download" : "Download resume PDF"}
      className="group relative isolate inline-flex h-12 min-w-44 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white px-6 text-sm font-semibold text-[#070B14] shadow-sm transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
    >
      <motion.span
        aria-hidden
        className="absolute inset-y-0 left-0 bg-[#070B14]"
        style={{ width }}
      />
      <span className={`relative z-10 transition-colors ${status === "downloading" || status === "done" ? "text-white" : "text-[#070B14]"}`}>
        {label}
        {status === "downloading" && progress > 0 ? ` ${Math.round(progress * 100)}%` : ""}
      </span>
    </button>
  );
}
