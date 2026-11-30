"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { publicAsset } from "../../lib/public-asset";
import styles from "./VideoPopup.module.css";

export type VideoPopupMedia = {
  title: string;
  src?: string;
  poster?: string;
};

type VideoPopupProps = {
  label: string;
  media: VideoPopupMedia;
  className?: string;
};

export function VideoPopup({ label, media, className }: VideoPopupProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "Tab") {
        const dialog = closeRef.current?.closest('[role="dialog"]');
        const focusable = dialog?.querySelectorAll<HTMLElement>('button, video[controls], a[href], [tabindex]:not([tabindex="-1"])');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [open]);

  return <>
    <button ref={triggerRef} type="button" className={`${styles.trigger} ${className ?? ""}`} onClick={() => setOpen(true)} aria-haspopup="dialog">{label}</button>
    {open && createPortal(<div className={styles.overlay} onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <div className={styles.dialog} role="dialog" aria-modal="true" aria-label={media.title}>
        <button ref={closeRef} type="button" className={styles.close} onClick={() => setOpen(false)} aria-label="Закрыть видео">
          <img src={publicAsset("/icons/ai-chat/close.svg")} alt="" width="32" height="32" />
        </button>
        {media.src ? <video className={styles.video} controls autoPlay muted playsInline preload="metadata" tabIndex={0} poster={media.poster ? publicAsset(media.poster) : undefined} src={publicAsset(media.src)}>
          Ваш браузер не поддерживает воспроизведение видео.
        </video> : <div className={styles.pending}>Видео о построении маршрута появится здесь после загрузки файла.</div>}
      </div>
    </div>, document.body)}
  </>;
}
