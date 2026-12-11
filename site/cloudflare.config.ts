import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "brookewinkler",
		compatibilityDate: "2026-09-30",
		workersDev: true,
		assets: {
			notFoundHandling: "404-page",
		},
	},
});
