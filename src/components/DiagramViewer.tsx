"use client";

import React, { useEffect, useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";

interface DiagramViewerProps {
  src: string;
  alt: string;
  zoomLabel: string;
  closeLabel: string;
  hint: string;
  /** Altura del thumbnail en la tarjeta */
  thumbClassName?: string;
  /** Fondo de la miniatura y del lienzo ampliado */
  surfaceClassName?: string;
}

/**
 * Miniatura de diagrama con visor ampliable accesible:
 * boton con nombre accesible, dialogo modal, foco atrapado, cierre con Escape/click fuera,
 * restauracion de foco y scroll interno (sin desbordar la pagina en movil).
 */
export default function DiagramViewer({
  src,
  alt,
  zoomLabel,
  closeLabel,
  hint,
  thumbClassName = "h-44",
  surfaceClassName = "bg-[#0b1220]",
}: DiagramViewerProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const triggerEl = triggerRef.current;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      } else if (e.key === "Tab") {
        // Unico elemento enfocable: mantener el foco dentro del dialogo.
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerEl?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`${zoomLabel}: ${alt}`}
        className={`group/diagram block w-full rounded-xl overflow-hidden border border-slate-300/80 dark:border-slate-700/80 ${surfaceClassName} hover:border-cyan-500/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 text-left cursor-zoom-in`}
      >
        <div className={`w-full ${thumbClassName} p-1.5 flex items-center justify-center ${surfaceClassName}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className="block w-full h-full max-w-full max-h-full object-contain"
          />
        </div>
        <div className="flex items-center justify-end gap-1.5 px-3 py-1.5 bg-slate-900/95 border-t border-slate-800/90 text-[11px] font-medium text-slate-200 group-hover/diagram:text-cyan-300 transition-colors">
          <Maximize2 className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span>{zoomLabel}</span>
        </div>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-black/80"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-[1400px] max-h-[92vh] flex flex-col rounded-2xl border border-slate-700 ${surfaceClassName} shadow-2xl overflow-hidden`}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-slate-800 bg-[#0b1220]">
              <p className="text-[11px] sm:text-xs font-mono text-slate-300">{hint}</p>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label={closeLabel}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-100 bg-slate-800 hover:bg-slate-700 border border-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                {closeLabel}
              </button>
            </div>
            {/* Scroll interno: en movil la imagen conserva legibilidad sin desbordar la pagina */}
            <div className={`overflow-auto p-2 sm:p-4 ${surfaceClassName}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={alt}
                className="w-[820px] max-w-none sm:w-auto sm:max-w-full sm:max-h-[78vh] h-auto mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
