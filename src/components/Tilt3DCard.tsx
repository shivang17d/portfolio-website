"use client";

import {
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
  type TouchEvent,
} from "react";

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  animationDelayMs?: number;
}

export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 8,
  animationDelayMs,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
  );
  const [isActive, setIsActive] = useState(false);

  const applyTiltAt = (clientX: number, clientY: number, scale = 1.016) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`
    );
  };

  const resetTilt = () => {
    setIsActive(false);
    setTransform(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    );
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    setIsActive(true);
    applyTiltAt(e.clientX, e.clientY, 1.018);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    setIsActive(true);
    applyTiltAt(e.clientX, e.clientY, 0.985);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") {
      window.setTimeout(resetTilt, 160);
    } else {
      applyTiltAt(e.clientX, e.clientY, 1.018);
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    setIsActive(true);
    applyTiltAt(touch.clientX, touch.clientY, 0.98);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    applyTiltAt(touch.clientX, touch.clientY, 0.985);
  };

  const handleTouchEnd = () => {
    window.setTimeout(resetTilt, 180);
  };

  return (
    <div
      ref={cardRef}
      data-active={isActive ? "true" : "false"}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={resetTilt}
      style={{
        transform,
        transformStyle: "preserve-3d",
        animationDelay:
          animationDelayMs !== undefined ? `${animationDelayMs}ms` : undefined,
        transition: isActive
          ? "transform 95ms cubic-bezier(0.22, 1, 0.36, 1)"
          : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`group/tilt relative touch-manipulation will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
