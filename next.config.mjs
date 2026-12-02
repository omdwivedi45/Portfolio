import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root to this folder (a stray lockfile in the home directory
  // otherwise makes Next.js trace the whole user profile and hang).
  outputFileTracingRoot: projectRoot,
  turbopack: { root: projectRoot },
  reactStrictMode: true,
};

export default nextConfig;
