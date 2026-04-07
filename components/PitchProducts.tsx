"use client";

import { useLiveQuery } from "@/lib/useLiveQuery";
import ProductCard from "@/components/ProductCard";

const PRODUCTS_QUERY = `
*[_type == "product" && count((categories[@ in $companyCats])) > 0]{
  _id,
  title,
  basePrice,
  cloudinaryId,
  categories,
  engravingLayout{
    text,
    x,
    y,
    fontSize,
    color,
    rotation,
    fontFamily,
    alignment,
    overlays[]{
      text,
      x,
      y,
      fontSize,
      color,
      rotation,
      fontFamily,
      alignment
    }
  },
  overlays[]{
    text,
    x,
    y,
    fontSize,
    color,
    rotation,
    fontFamily,
    alignment
  }
}
`;

export default function PitchProducts({ companyCats, companyName }: any) {
  // const products =
  //   useLiveQuery(PRODUCTS_QUERY, {
  //     companyCats,
  //   }) || [];
  const raw = useLiveQuery(PRODUCTS_QUERY, { companyCats });

  const products = Array.isArray(raw)
    ? raw
    : Array.isArray((raw as any)?.data)
      ? (raw as any).data
      : [];
  console.log("RAW PRODUCTS:", raw);
  if (!products) return <div>Loading...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product: any) => (
        <ProductCard
          key={product._id}
          product={product}
          companyName={companyName}
        />
      ))}
    </div>
  );
}
