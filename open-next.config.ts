import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Cloudflare has no content/ folder to read, so serve the pages exactly as they were built.
// shortcut: no revalidation; swap the cache if a page ever needs to change without a deploy.
const config = {
  ...defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache }),
  buildCommand: "npx next build", // "npm run build" is this adapter, so it must not call itself
};

export default config;
