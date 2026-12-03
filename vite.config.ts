import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// Cloudflare Pages sets NODE_OPTIONS=--use-openssl-ca on its build machines. SvelteKit
// builds in a worker thread, and on Node 18 a worker refuses to start with that option,
// which fails the build. The main process has already applied it, so drop it here and
// keep any other options.
if (process.env.NODE_OPTIONS) {
	process.env.NODE_OPTIONS = process.env.NODE_OPTIONS.replace(/--use-openssl-ca\b/g, '').trim();
}

export default defineConfig({
	plugins: [sveltekit()]
});
