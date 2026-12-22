
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

interface ProductImageZoomProps {
  src: string;
  alt: string;
}

export default function ProductImageZoom({
  src,
  alt,
}: ProductImageZoomProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStart = useRef({
    x: 0,
    y: 0,
    imageX: 0,
    imageY: 0,
  });

  function closeZoom() {
    setIsZoomed(false);
    setPosition({ x: 0, y: 0 });
    setIsDragging(false);
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeZoom();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;

    event.currentTarget.setPointerCapture(event.pointerId);

    dragStart.current = {
      x: event.clientX,
      y: event.clientY,
      imageX: position.x,
      imageY: position.y,
    };

    setIsDragging(true);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;

    setPosition({
      x: dragStart.current.imageX + event.clientX - dragStart.current.x,
      y: dragStart.current.imageY + event.clientY - dragStart.current.y,
    });
  }

  function handlePointerUp() {
    setIsDragging(false);
  }

  return (
    <>
      <div className={styles.productImage}>
        <button
          type="button"
          className={styles.zoomTrigger}
          onClick={() => setIsZoomed(true)}
          aria-label={`Ampliar imagem de ${alt}`}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
            className={styles.productPhoto}
          />
        </button>
      </div>

      {isZoomed && (
        <div
          className={styles.zoomOverlay}
          onClick={closeZoom}
          role="dialog"
          aria-modal="true"
          aria-label={`Imagem ampliada: ${alt}`}
        >
          <button
            type="button"
            className={styles.zoomClose}
            onClick={closeZoom}
            aria-label="Fechar ampliação"
          >
            ×
          </button>

          <div
            className={styles.zoomContent}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onClick={(event) => event.stopPropagation()}
            style={{
              cursor: isDragging ? "grabbing" : "grab",
            }}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes="100vw"
              draggable={false}
              className={styles.zoomImage}
              style={{
                transform: `translate(${position.x}px, ${position.y}px) scale(1.5)`,
                transformOrigin: "center",
                transition: isDragging ? "none" : "transform 0.15s ease",
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}
