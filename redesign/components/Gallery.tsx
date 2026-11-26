"use client";
import { useRef, useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import type { Art } from "@/data/catalog";
export function Gallery({ art, title }: { art: Art[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null),
    [index, setIndex] = useState(0),
    [opened, setOpened] = useState(false);
  const photo = art[index],
    move = useCallback(
      (n: number) => setIndex((i) => (i + n + art.length) % art.length),
      [art.length],
    );
  useEffect(() => {
    const d = dialog.current;
    const key = (e: KeyboardEvent) => {
      if (!d?.open) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        move(1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        move(-1);
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      document.body.classList.remove("modal-open");
    };
  }, [move]);
  return (
    <>
      <div className={"gallery " + (art.length === 1 ? "single" : "")}>
        {art.map((a, i) => (
          <figure key={a.src}>
            <button
              className="art-mount"
              onClick={() => {
                setIndex(i);
                setOpened(true);
                dialog.current?.showModal();
                document.body.classList.add("modal-open");
              }}
              aria-label={"Enlarge " + a.alt}
            >
              <img
                src={a.preview ?? a.src}
                srcSet={
                  a.preview
                    ? a.preview + " 760w, " + a.src + " " + a.width + "w"
                    : undefined
                }
                sizes="(max-width: 700px) 92vw, 52vw"
                alt={a.alt}
                width={a.width}
                height={a.height}
                loading="lazy"
              />
              <span>
                <Maximize2 size={17} />
              </span>
            </button>
            <figcaption>{a.alt}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={title + " artwork viewer"}
        onClose={() => {
          setOpened(false);
          document.body.classList.remove("modal-open");
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <header>
          <strong>{title}</strong>
          <span>
            {index + 1} / {art.length}
          </span>
          <button
            aria-label="Close artwork viewer"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </header>
        {opened && photo && (
          <figure>
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
            />
            <figcaption>
              {photo.alt}{" "}
              <a href={photo.src} target="_blank" rel="noreferrer">
                Open full resolution
              </a>
            </figcaption>
          </figure>
        )}
        {art.length > 1 && (
          <div className="viewer-controls">
            <button aria-label="Previous artwork" onClick={() => move(-1)}>
              <ChevronLeft />
            </button>
            <button aria-label="Next artwork" onClick={() => move(1)}>
              <ChevronRight />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
