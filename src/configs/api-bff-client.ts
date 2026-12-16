type ApiOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
};

export function bffClientRequest(
  path: `/${string}`,
  { body, headers, ...options }: ApiOptions = {},
): Promise<Response> {
  const finalHeaders = new Headers(headers);
  if (body !== undefined) {
    finalHeaders.set("Content-Type", "application/json");
  }

  return fetch(`/api${path}`, {
    ...options,
    headers: finalHeaders,
    body: body === undefined ? undefined : JSON.stringify(body),
  }).catch(() => Response.error());
}
