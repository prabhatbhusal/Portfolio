"use client";
import { Button } from "./ui/Button";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, Maximize, RotateCcw, X } from "lucide-react";
import type { GameShot, UnityBuild } from "@/@types/common.types";

type Instance = { Quit(): Promise<void> };
type UnityWindow = Window & {
  createUnityInstance?: (
    canvas: HTMLCanvasElement,
    config: Record<string, unknown>,
    onProgress: (value: number) => void,
  ) => Promise<Instance>;
};

let occupied = false;

function compatibility(build: UnityBuild) {
  if (matchMedia("(pointer: coarse) and (hover: none)").matches)
    return "Use a desktop browser with a keyboard and mouse for this game.";
  if (
    !window.isSecureContext ||
    !window.WebAssembly ||
    !document.createElement("canvas").getContext("webgl2")
  )
    return "Use HTTPS and a 64-bit desktop browser with WebGL 2 and WebAssembly enabled.";
  if (
    build.threads &&
    (!window.crossOriginIsolated || !window.SharedArrayBuffer)
  )
    return "This game needs cross-origin isolation. Check the hosting configuration.";
}

export default function UnityPlayer({
  build,
  title,
  poster,
}: {
  build: UnityBuild;
  title: string;
  poster?: GameShot;
}) {
  const host = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const play = useRef<HTMLButtonElement>(null);
  const session = useRef<{ close: () => Promise<void> } | null>(null);
  const [phase, setPhase] = useState<
    "idle" | "loading" | "running" | "closing"
  >("idle");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  useLayoutEffect(() => {
    const leave = () => {
      void session.current?.close();
      setPhase("idle");
    };
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      void session.current?.close();
    };
  }, []);

  async function stop(restart = false, message = "") {
    const current = session.current;
    if (!current) return;
    setPhase("closing");
    await current.close();
    if (!host.current) return;
    setError(message);
    if (restart) {
      setPhase("idle");
      start();
    } else {
      setPhase("idle");
      requestAnimationFrame(() => play.current?.focus());
    }
  }

  function start() {
    if (!host.current || session.current) return;
    const reason = compatibility(build);
    if (reason || occupied) {
      setError(reason || "Exit the active game before starting another.");
      return;
    }
    setError("");
    setProgress(0);
    setPhase("loading");
    occupied = true;

    // A fresh browsing context owns Unity's globals, key handlers and workers.
    const frame = document.createElement("iframe");
    frame.title = title;
    frame.allowFullscreen = true;
    host.current.append(frame);
    const win = frame.contentWindow as UnityWindow;
    const doc = frame.contentDocument!;
    doc.body.style.cssText = "margin:0;overflow:hidden;background:black";
    const canvas = doc.createElement("canvas");
    canvas.style.cssText = "display:block;width:100vw;height:100vh";
    canvas.width = 1280;
    canvas.height = 720;
    canvas.tabIndex = 0;
    canvas.setAttribute("aria-label", title);
    doc.body.append(canvas);
    const focus = () => canvas.focus({ preventScroll: true });
    canvas.addEventListener("pointerdown", focus);
    let instance: Instance | undefined;
    let closed = false;
    const fail = () => {
      if (!closed)
        void stop(
          false,
          "The game could not run. Check your connection or try reloading.",
        );
    };
    const timer = window.setTimeout(fail, 180000);
    session.current = {
      async close() {
        closed = true;
        session.current = null;
        clearTimeout(timer);
        if (doc.pointerLockElement) doc.exitPointerLock();
        if (document.fullscreenElement === stage.current)
          void document.exitFullscreen().catch(() => {});
        try {
          if (instance)
            await Promise.race([
              instance.Quit(),
              new Promise((resolve) => setTimeout(resolve, 3000)),
            ]);
        } catch {
          // Removing the frame also disposes a crashed or partially loaded runtime.
        } finally {
          frame.remove();
          occupied = false;
        }
      },
    };
    win.addEventListener("error", fail);
    win.addEventListener("unhandledrejection", fail);
    canvas.addEventListener("webglcontextlost", fail);
    win.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Escape" || event.key === "Tab") {
          if (doc.pointerLockElement) doc.exitPointerLock();
          event.preventDefault();
          stage.current?.querySelector("button")?.focus();
        }
      },
      true,
    );
    const url = (file: string) =>
      new URL(build.base + "/" + file, location.href).href;
    const script = doc.createElement("script");
    script.src = url(build.loader);
    script.crossOrigin = "anonymous";
    script.onerror = fail;
    script.onload = async () => {
      if (closed) return;
      if (!win.createUnityInstance) return fail();
      try {
        instance = await win.createUnityInstance(
          canvas,
          {
            dataUrl: url(build.data),
            frameworkUrl: url(build.framework),
            codeUrl: url(build.code),
            streamingAssetsUrl: url(build.streamingAssets ?? "StreamingAssets"),
            productName: title,
            showBanner: (_message: string, type: string) => {
              if (type === "error") fail();
            },
          },
          (value) => {
            if (!closed) setProgress(Math.round(value * 100));
          },
        );
        clearTimeout(timer);
        if (closed) await instance.Quit();
        else {
          setPhase("running");
          focus();
        }
      } catch {
        fail();
      }
    };
    doc.head.append(script);
  }

  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await stage.current!.requestFullscreen();
      host.current
        ?.querySelector("iframe")
        ?.contentDocument?.querySelector("canvas")
        ?.focus();
    } catch {
      setError("Fullscreen is unavailable in this browser.");
    }
  }

  return (
    <div className="player" ref={stage}>
      <div className="viewport">
        <div ref={host} />
        {phase === "idle" && (
          <>
            {poster && <Image src={poster.src} alt={poster.alt} fill />}
            <Button variant="launcher" ref={play} onClick={start}>
              <Play size={18} /> Play Now
            </Button>
          </>
        )}
        {phase === "loading" && (
          <div role="status">
            Loading {progress}%{" "}
            <progress value={progress} max="100" aria-label="Loading game" />
          </div>
        )}
      </div>
      {phase !== "idle" && (
        <div className="toolbar">
          {phase === "running" && (
            <>
              <Button variant="outline" onClick={fullscreen}>
                <Maximize size={16} /> Fullscreen
              </Button>
              <Button variant="outline" onClick={() => stop(true)}>
                <RotateCcw size={16} /> Restart
              </Button>
            </>
          )}
          <Button
            variant="outline"
            loading={phase === "closing"}
            onClick={() => stop()}
          >
            <X size={16} /> {phase === "closing" ? "Closing…" : "Exit game"}
          </Button>
          <small>Esc returns focus to player controls.</small>
        </div>
      )}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
