import React from "react";

interface QrCodeSvgProps {
  size?: number;
  className?: string;
}

const MATRIX: number[][] = [
  [1,1,1,1,1,1,1,0,1,0,1,1,0,1,0,1,1,1,1,1,1,1],
  [1,0,0,0,0,0,1,0,0,1,0,1,1,0,0,1,0,0,0,0,0,1],
  [1,0,1,1,1,0,1,0,1,1,0,0,1,0,0,1,0,1,1,1,0,1],
  [1,0,1,1,1,0,1,0,1,0,1,0,0,1,0,1,0,1,1,1,0,1],
  [1,0,1,1,1,0,1,0,0,1,1,1,0,0,0,1,0,1,1,1,0,1],
  [1,0,0,0,0,0,1,0,1,0,0,1,1,1,0,1,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,0,1,0,1,0,1,0,0,1,1,1,1,1,1,1],
  [0,0,0,0,0,0,0,0,1,1,0,1,0,1,0,0,0,0,0,0,0,0],
  [1,0,1,1,0,1,1,1,0,0,1,0,1,1,1,0,1,0,1,1,0,1],
  [0,1,1,0,1,0,0,1,1,0,0,1,0,0,1,1,0,1,0,0,1,0],
  [1,1,0,1,0,1,1,0,1,1,1,0,1,1,0,0,1,1,0,1,1,1],
  [0,1,0,0,1,1,0,1,0,1,0,1,0,0,1,1,0,0,1,0,1,0],
  [1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,0,1,1,0,1,0,1],
  [0,0,1,0,1,1,0,1,0,1,0,0,1,1,0,1,0,1,1,0,1,0],
  [0,0,0,0,0,0,0,0,1,0,1,1,0,0,1,0,1,0,0,1,0,1],
  [1,1,1,1,1,1,1,0,0,1,0,1,1,0,1,1,0,1,1,0,1,0],
  [1,0,0,0,0,0,1,0,1,1,1,0,0,1,0,0,1,0,1,1,0,1],
  [1,0,1,1,1,0,1,0,0,0,1,1,0,1,1,1,0,1,0,0,1,0],
  [1,0,1,1,1,0,1,0,1,1,0,0,1,0,0,0,1,1,1,0,1,1],
  [1,0,1,1,1,0,1,0,1,0,1,1,0,1,1,0,0,0,1,1,0,0],
  [1,0,0,0,0,0,1,0,0,1,0,0,1,0,0,1,1,0,1,0,1,1],
  [1,1,1,1,1,1,1,0,1,0,1,1,0,1,0,1,0,1,0,1,1,0],
];

export function QrCodeSvg({ size = 160, className = "" }: QrCodeSvgProps) {
  const cells = MATRIX.length;
  const padding = 2;
  const viewSize = cells + padding * 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${viewSize} ${viewSize}`}
      className={`rounded-xl bg-white p-1.5 ${className}`}
      role="img"
      aria-label="QR code to download Crushzo mobile app"
    >
      <rect width={viewSize} height={viewSize} fill="#FFFFFF" rx="1.5" />
      {MATRIX.map((row, y) =>
        row.map((cell, x) =>
          cell ? (
            <rect
              key={`${x}-${y}`}
              x={x + padding}
              y={y + padding}
              width={0.92}
              height={0.92}
              rx={0.2}
              fill="#1E1522"
            />
          ) : null
        )
      )}
      <rect
        x={viewSize / 2 - 2.3}
        y={viewSize / 2 - 2.3}
        width={4.6}
        height={4.6}
        rx={1}
        fill="#FFFFFF"
      />
      <rect
        x={viewSize / 2 - 1.7}
        y={viewSize / 2 - 1.7}
        width={3.4}
        height={3.4}
        rx={0.8}
        fill="#FE3562"
      />
      <path
        d={`M ${viewSize / 2} ${viewSize / 2 + 1.0} C ${viewSize / 2} ${viewSize / 2 + 1.0} ${viewSize / 2 - 1.1} ${viewSize / 2 + 0.2} ${viewSize / 2 - 1.1} ${viewSize / 2 - 0.5} C ${viewSize / 2 - 1.1} ${viewSize / 2 - 0.9} ${viewSize / 2 - 0.75} ${viewSize / 2 - 1.2} ${viewSize / 2 - 0.4} ${viewSize / 2 - 1.2} C ${viewSize / 2 - 0.18} ${viewSize / 2 - 1.2} ${viewSize / 2} ${viewSize / 2 - 1.0} ${viewSize / 2} ${viewSize / 2 - 0.85} C ${viewSize / 2} ${viewSize / 2 - 1.0} ${viewSize / 2 + 0.18} ${viewSize / 2 - 1.2} ${viewSize / 2 + 0.4} ${viewSize / 2 - 1.2} C ${viewSize / 2 + 0.75} ${viewSize / 2 - 1.2} ${viewSize / 2 + 1.1} ${viewSize / 2 - 0.9} ${viewSize / 2 + 1.1} ${viewSize / 2 - 0.5} C ${viewSize / 2 + 1.1} ${viewSize / 2 + 0.2} ${viewSize / 2} ${viewSize / 2 + 1.0} ${viewSize / 2} ${viewSize / 2 + 1.0} Z`}
        fill="#FFFFFF"
      />
    </svg>
  );
}
