// Spam URLs left over from the old, hacked host. 410 tells Google they are gone for good.
export const onRequest = () =>
  new Response("Gone", {
    status: 410,
    headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
