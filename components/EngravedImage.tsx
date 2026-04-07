"use client";

import React from "react";
import { CldImage } from "next-cloudinary";
import { Overlay } from "@/types/product";

type Props = {
  cloudinaryId: string;
  alt?: string;
  overlays?: Overlay[];
};

export default function EngravedImage({
  cloudinaryId,
  alt = "Engraved product",
  overlays = [],
}: Props) {
  const [aspectRatio, setAspectRatio] = React.useState(600 / 400);

  const handleImageLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = event.currentTarget;
    if (naturalWidth && naturalHeight) {
      setAspectRatio(naturalHeight / naturalWidth);
    }
  };

  if (!cloudinaryId) {
    return (
      <div className="w-full h-[300px] bg-gray-100 flex items-center justify-center text-gray-400 border rounded">
        No image selected
      </div>
    );
  }

  const cloudName =
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "morris-better-engraving";

  return (
    <div
      className="relative w-full bg-gray-100 overflow-hidden"
      style={{ paddingTop: `${aspectRatio * 100}%` }}
    >
      <CldImage
        src={cloudinaryId}
        alt={alt}
        width={400}
        height={600}
        loading="eager"
        // ✅ CORRECT WAY
        config={{
          cloud: {
            cloudName,
          },
        }}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "contain",
        }}
        onLoad={handleImageLoad}
      />

      {overlays.map((overlay, idx) => {
        const topPct = overlay.y !== undefined ? 100 - overlay.y : 50;

        return (
          <div
            key={idx}
            className="absolute font-bold"
            style={{
              left: `${overlay.x ?? 50}%`,
              top: `${topPct}%`,
              transform: `translate(-50%, -50%) rotate(${
                overlay.rotation || 0
              }deg)`,

              fontSize: overlay.fontSize || 22,
              fontWeight: overlay.fontWeight || "bold",
              color: overlay.color || "#000000",
              fontFamily: overlay.fontFamily || "Arial",
              textAlign: (overlay.alignment || "center") as any,

              // BOX
              width: overlay.boxWidth ? `${overlay.boxWidth}px` : "200px",
              height: overlay.boxHeight ? `${overlay.boxHeight}px` : "80px",

              // WRAP
              whiteSpace: "normal",
              wordBreak: "break-word",
              overflowWrap: "break-word",

              pointerEvents: "none",
              display: "flex",
              alignItems: "center",
              justifyContent:
                overlay.alignment === "left"
                  ? "flex-start"
                  : overlay.alignment === "right"
                    ? "flex-end"
                    : "center",
            }}
          >
            {overlay.text}
          </div>
        );
      })}
    </div>
  );
}
