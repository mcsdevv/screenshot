import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Static export: the site is served as plain files from the owner's
  // own server (see the infra repo's screenshot runbook), not by a
  // Node runtime. Every route is prerendered at build time.
  output: 'export',
};

export default withMDX(config);
