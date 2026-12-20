export async function onRequest(context) {
  const { request, env } = context;

  console.log({
    method: request.method,
    url: request.url,
    pathname: new URL(request.url).pathname,
  });
  // Forward the original request to your API Worker.
  return env.API.fetch(request);
}
