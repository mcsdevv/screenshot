import { createFromSource } from 'fumadocs-core/search/server';
import { source } from '@/lib/source';

// Static search index: with `output: 'export'` this handler is
// prerendered to a plain file at build time, so docs search keeps
// working without a server.
export const revalidate = false;

export const { staticGET: GET } = createFromSource(source);
