const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const siteUrl = configuredUrl ? new URL(configuredUrl) : undefined;
export const indexable = Boolean(siteUrl) && process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
export const siteDescription = "Ansh Goyal builds across AI, software, computer vision, IoT, and robotics. Explore selected systems, engineering work, and leadership.";
