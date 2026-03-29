import { createClient } from "@sanity/client";
console.log("Project ID:", process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2025-03-26",
  useCdn: false,
});
