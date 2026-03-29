// app/pitch/[companyName]/page.tsx

import { client } from "@/lib/sanity";
import ProductCard from "@/components/ProductCard";
import PitchProducts from "@/components/PitchProducts";

export default async function PitchPage({
  params,
}: {
  params: Promise<{ companyName: string }>;
}) {
  const { companyName } = await params;

  // Fetch the Company
  const company = await client.fetch(
    `*[_type == "company" && slug.current == $name][0]`,
    { name: companyName },
  );

  if (!company) {
    return (
      <div className="p-12 text-center">
        <h1 className="text-2xl">Company not found.</h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="mb-12 text-center">
        <h1 className="text-5xl font-bold text-gray-900">
          Custom Laser Engraved Products for
        </h1>
        <p className="text-4xl font-semibold text-green-700 mt-4">
          {company.name}
        </p>
        <p className="text-gray-600 mt-3 text-lg">
          High-quality engraving and CNC work tailored for your business
        </p>
      </div>

      {/* {products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-600">
            No matching products found for this company yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product: any) => (
            <ProductCard
              key={product._id}
              product={product}
              companyName={company.name}
            />
          ))}
        </div>
      )} */}
      <PitchProducts
        companyCats={company.targetCategories || []}
        companyName={company.name}
      />
    </div>
  );
}
