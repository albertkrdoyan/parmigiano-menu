export async function onRequest(context) {
  const { request, env } = context;

  // Forward the original request to your API Worker.
  return env.API.fetch(request);
}
