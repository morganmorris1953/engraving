"use client";

import EngravedImage from "./EngravedImage";
import { Overlay } from "@/types/product";

type ProductCardProps = {
  product: {
    _id: string;
    title: string;
    basePrice: number;
    cloudinaryId: string;
    categories?: string[];
    engravingLayout?: {
      text?: string;
      x?: number;
      y?: number;
      fontSize?: number;
      color?: string;
      rotation?: number;
      fontFamily?: string;
      overlays?: Overlay[];
    };
    overlays?: Overlay[];
  };
  companyName?: string;
};

export default function ProductCard({
  product,
  companyName,
}: ProductCardProps) {
  const engravingOverlay: Overlay[] = product.engravingLayout
    ? [
        {
          text: product.engravingLayout.text || "",
          x: product.engravingLayout.x ?? 50,
          y: product.engravingLayout.y ?? 50,
          fontSize: product.engravingLayout.fontSize ?? 40,
          color: product.engravingLayout.color ?? "#000000",
          rotation: product.engravingLayout.rotation ?? 0,
          fontFamily: product.engravingLayout.fontFamily || "Arial",
          fontWeight: "bold",
        },
      ]
    : [];

  const companyOverlay: Overlay[] = companyName
    ? [
        {
          text: companyName,
          x: product.engravingLayout?.x ?? 50,
          y: product.engravingLayout?.y ?? 50,
          fontSize: product.engravingLayout?.fontSize ?? 28,
          color: "#d4d0d0",
          rotation: product.engravingLayout?.rotation ?? 0,
          fontFamily: product.engravingLayout?.fontFamily || "Arial",
          fontWeight: "bold",
        },
      ]
    : [];

  const combinedOverlays: Overlay[] = [
    ...(product.engravingLayout?.overlays || product.overlays || []),
    ...engravingOverlay,
    ...companyOverlay,
  ];

  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white">
      {/* Image */}
      <div className="relative w-full bg-gray-50">
        <EngravedImage
          cloudinaryId={product.cloudinaryId}
          overlays={combinedOverlays}
        />
      </div>

      {/* Product Info */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 line-clamp-2 min-h-[3.5rem]">
          {product.title}
        </h3>

        <p className="text-3xl font-bold text-green-600 mt-3">
          ${product.basePrice || 0}
        </p>

        <div className="mt-6 text-sm text-gray-500">
          Color options coming soon...
        </div>

        {product.categories && product.categories.length > 0 && (
          <p className="text-xs text-gray-400 mt-4">
            Categories: {product.categories.join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}
