/**
 * Cloudflare Worker Proxy for Google Apps Script CV Website
 * Fetches ?raw=1 from Google Apps Script so the browser receives
 * clean native HTML directly (no Google wrapper iframe).
 */
const GAS_EXEC_URL = "https://script.google.com/macros/s/YOUR_APPS_SCRIPT_DEPLOYMENT_ID/exec";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const targetUrl = new URL(GAS_EXEC_URL);
    url.searchParams.forEach((value, key) => {
      targetUrl.searchParams.set(key, value);
    });
    targetUrl.searchParams.set("raw", "1");

    const upstream = await fetch(targetUrl.toString(), {
      method: "GET",
      redirect: "follow",
      headers: {
        "User-Agent": request.headers.get("User-Agent") || "Cloudflare-Worker",
      },
    });

    const body = await upstream.text();
    return new Response(body, {
      status: upstream.status,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=300",
        "x-content-type-options": "nosniff",
      },
    });
  },
};
