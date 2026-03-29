"use client";

import EngravedImage from "./EngravedImage";

type ProductCardProps = {
  product: {
    _id: string;
    title: string;
    basePrice: number;
    cloudinaryId: string;
    categories?: string[];
    engravingLayout?: {
      x?: number;
      y?: number;
      fontSize?: number;
      color?: string;
    };
  };
  companyName?: string;
};

export default function ProductCard({
  product,
  companyName,
}: ProductCardProps) {
  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white">
      {/* Engraved Image */}
      <div className="relative aspect-square bg-gray-50">
        <EngravedImage
          cloudinaryId={product.cloudinaryId} // ← Fixed: use cloudinaryId instead of src
          text={companyName || "Your Company Name Here"}
          layout={product.engravingLayout}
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

        {/* Placeholder for Color Selector */}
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
