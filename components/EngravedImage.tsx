"use client";

import { CldImage } from "next-cloudinary";

type Props = {
  cloudinaryId: string;
  alt?: string;
  text?: string;
  layout?: {
    x?: number;
    y?: number;
    fontSize?: number;
    color?: string;
  };
};

export default function EngravedImage({
  cloudinaryId,
  alt = "Engraved product",
  text = "Your Company Name Here",
  layout,
}: Props) {
  if (!cloudinaryId) {
    return (
      <div className="w-full h-[300px] bg-gray-100 flex items-center justify-center text-gray-400 border rounded">
        No image selected
      </div>
    );
  }

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  // Fallback for Sanity Studio
  if (!cloudName) {
    return (
      <div className="relative w-full h-[300px] bg-gray-100 border rounded overflow-hidden flex items-center justify-center">
        <img
          src={`https://res.cloudinary.com/${cloudName || "morris-better-engraving"}/image/upload/${cloudinaryId}`}
          alt={alt}
          className="max-h-full max-w-full object-contain"
          onError={(e) => {
            // If it fails, show a nice placeholder
            const target = e.target as HTMLImageElement;
            target.src = "https://placehold.co/400x400?text=No+Image";
          }}
        />
        <div className="absolute bottom-3 left-3 bg-black/70 text-white text-xs px-3 py-1 rounded">
          {text}
        </div>
      </div>
    );
  }

  // Normal Next.js usage
  return (
    <div className="relative w-full h-[300px] bg-gray-100">
      <CldImage
        src={cloudinaryId}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 400px"
        style={{ objectFit: "contain" }}
        overlays={[
          {
            position: {
              gravity: "north_west",
              x: layout?.x || 10,
              y: layout?.y || 20,
            },
            text: {
              text,
              fontFamily: "Arial",
              fontSize: layout?.fontSize || 42,
              fontWeight: "bold",
              color: layout?.color || "#000000",
            },
          },
        ]}
      />
    </div>
  );
}
