const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ansh-portfolio-blond.vercel.app";
export const siteUrl = new URL(configuredUrl);
// Keep preview deployments out of search results; allow an explicit override.
export const indexable = process.env.VERCEL_ENV !== "preview" && (
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ||
  (process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false" && process.env.VERCEL_ENV === "production")
);
export const siteDescription = "Ansh Goyal builds across AI, software, computer vision, IoT, and robotics. Explore selected systems, engineering work, and leadership.";
