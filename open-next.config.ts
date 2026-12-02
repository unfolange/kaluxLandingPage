import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No incremental cache: every page is prerendered at build time and the site
// uses no ISR/revalidate. Add the R2 cache (see the package template) if that changes.
export default defineCloudflareConfig();
