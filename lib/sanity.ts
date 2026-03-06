import { createClient } from "next-sanity";

const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? process.env.SANITY_PROJECT_ID;

if (!projectId) {
  throw new Error(
    "Missing Sanity projectId. Set NEXT_PUBLIC_SANITY_PROJECT_ID (or SANITY_PROJECT_ID).",
  );
}

if (!/^[a-z0-9-]+$/.test(projectId)) {
  throw new Error(
    "Invalid Sanity projectId. It can only contain a-z, 0-9, and dashes.",
  );
}

const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET ??
  process.env.SANITY_DATASET ??
  "production";

export const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false, // Desactivar CDN para operaciones de escritura
  token: process.env.SANITY_API_TOKEN, // Token con permisos de escritura
});