import process from "node:process";
import vinextHandler from "vinext/server/fetch-handler";

export { WeeklyGuideScout } from "./workers/weekly-guide-scout.mjs";

const runtimeEnvironmentBindings = [
  "OPENAI_API_KEY",
  "PARTNER_INQUIRY_FROM_EMAIL",
  "PUBLIC_SITE_URL",
  "RESEND_API_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "SUPABASE_URL",
  "VITNI_PREVIEW",
];

const worker = {
  async fetch(request, env, ctx) {
    for (const name of runtimeEnvironmentBindings) {
      const value = env[name];
      if (typeof value === "string") process.env[name] = value;
    }

    const response = await vinextHandler.fetch(request, env, ctx);
    // Worker Preview URLs are public; keep duplicate pages out of search indexes.
    if (env.VITNI_PREVIEW === "true" || new URL(request.url).hostname.endsWith(".workers.dev")) {
      const headers = new Headers(response.headers);
      headers.set("X-Robots-Tag", "noindex, nofollow");
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    }
    return response;
  },
  async scheduled({ scheduledTime }, _env, ctx) {
    try {
      await ctx.exports.WeeklyGuideScout.create({
        id: `guide-scout-${scheduledTime}`,
        params: { scheduledTime },
      });
    } catch (error) {
      if (!(error instanceof Error) || !error.message.includes("(instance.already_exists)")) throw error;
    }
  },
};

export default worker;
