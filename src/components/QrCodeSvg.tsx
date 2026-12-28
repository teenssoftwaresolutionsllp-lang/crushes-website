import React from "react";
import QRCode from "qrcode";

interface QrCodeSvgProps {
  size?: number;
  value?: string;
  className?: string;
}

const DEFAULT_QR_URL = "https://crushzo.com/download";

export function QrCodeSvg({
  size = 160,
  value = DEFAULT_QR_URL,
  className = "",
}: QrCodeSvgProps) {
  const qr = QRCode.create(value, { errorCorrectionLevel: "H" });
  const cells = qr.modules.size;
  const data = qr.modules.data;
  const padding = 2;
  const viewSize = cells + padding * 2;
  const centerBoxSize = Math.max(4.4, cells * 0.19);
  const innerBoxSize = centerBoxSize * 0.74;

  const rects: React.ReactNode[] = [];
  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      if (data[y * cells + x]) {
        rects.push(
          <rect
            key={`${x}-${y}`}
            x={x + padding}
            y={y + padding}
            width={0.94}
            height={0.94}
            rx={0.18}
            fill="#082F2F"
          />
        );
      }
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${viewSize} ${viewSize}`}
      className={`rounded-xl bg-white p-1.5 ${className}`}
      role="img"
      aria-label={`QR code to download CrushZo mobile app (${value})`}
    >
      <rect width={viewSize} height={viewSize} fill="#FFFFFF" rx="1.5" />
      {rects}
      <rect
        x={viewSize / 2 - centerBoxSize / 2}
        y={viewSize / 2 - centerBoxSize / 2}
        width={centerBoxSize}
        height={centerBoxSize}
        rx={1}
        fill="#FFFFFF"
      />
      <rect
        x={viewSize / 2 - innerBoxSize / 2}
        y={viewSize / 2 - innerBoxSize / 2}
        width={innerBoxSize}
        height={innerBoxSize}
        rx={0.8}
        fill="#017373"
      />
      <path
        d={`M ${viewSize / 2} ${viewSize / 2 + innerBoxSize * 0.3} C ${viewSize / 2} ${viewSize / 2 + innerBoxSize * 0.3} ${viewSize / 2 - innerBoxSize * 0.32} ${viewSize / 2 + innerBoxSize * 0.06} ${viewSize / 2 - innerBoxSize * 0.32} ${viewSize / 2 - innerBoxSize * 0.15} C ${viewSize / 2 - innerBoxSize * 0.32} ${viewSize / 2 - innerBoxSize * 0.27} ${viewSize / 2 - innerBoxSize * 0.22} ${viewSize / 2 - innerBoxSize * 0.35} ${viewSize / 2 - innerBoxSize * 0.12} ${viewSize / 2 - innerBoxSize * 0.35} C ${viewSize / 2 - innerBoxSize * 0.05} ${viewSize / 2 - innerBoxSize * 0.35} ${viewSize / 2} ${viewSize / 2 - innerBoxSize * 0.29} ${viewSize / 2} ${viewSize / 2 - innerBoxSize * 0.25} C ${viewSize / 2} ${viewSize / 2 - innerBoxSize * 0.29} ${viewSize / 2 + innerBoxSize * 0.05} ${viewSize / 2 - innerBoxSize * 0.35} ${viewSize / 2 + innerBoxSize * 0.12} ${viewSize / 2 - innerBoxSize * 0.35} C ${viewSize / 2 + innerBoxSize * 0.22} ${viewSize / 2 - innerBoxSize * 0.35} ${viewSize / 2 + innerBoxSize * 0.32} ${viewSize / 2 - innerBoxSize * 0.27} ${viewSize / 2 + innerBoxSize * 0.32} ${viewSize / 2 - innerBoxSize * 0.15} C ${viewSize / 2 + innerBoxSize * 0.32} ${viewSize / 2 + innerBoxSize * 0.06} ${viewSize / 2} ${viewSize / 2 + innerBoxSize * 0.3} ${viewSize / 2} ${viewSize / 2 + innerBoxSize * 0.3} Z`}
        fill="#FFFFFF"
      />
    </svg>
  );
}
