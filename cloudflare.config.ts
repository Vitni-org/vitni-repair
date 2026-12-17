import { bindings, defineConfig, defineWorker, exports as workerExports, triggers } from "cf/config";

export default defineConfig(({ isPreview }) => ({
  worker: defineWorker({
    name: "repairlens",
    entrypoint: "cloudflare-worker.mjs",
    compatibilityDate: "2026-10-25",
    compatibilityFlags: ["nodejs_compat", "nodejs_compat_populate_process_env"],
    triggers: isPreview ? [] : [triggers.scheduled({ schedule: "0 8 * * 1" })],
    exports: isPreview ? {} : {
      WeeklyGuideScout: workerExports.workflow({
        name: "vitni-weekly-guide-scout",
        concurrency: { limit: 1 },
      }),
    },
    domains: isPreview ? [] : ["vitni.cc"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      PUBLIC_SITE_URL: bindings.text("https://vitni.cc"),
      VITNI_PREVIEW: bindings.text(isPreview ? "true" : "false"),
    },
  }),
}));
