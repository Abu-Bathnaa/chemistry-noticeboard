// Use live pages while online so deployments and Supabase data stay current.
self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;

  event.respondWith(fetch(event.request).catch(() => new Response(
    "<!doctype html><html lang='en'><meta name='viewport' content='width=device-width, initial-scale=1'><title>Offline</title><h1>You're offline</h1><p>Reconnect and reload to open the Chemistry Noticeboard.</p></html>",
    { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } }
  )));
});
