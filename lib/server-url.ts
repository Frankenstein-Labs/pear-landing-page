import { headers } from "next/headers";
import { getURL } from "./utils";

/**
 * Absolute origin of the current request.
 *
 * Used to build OAuth and email redirect URLs so they always target the domain
 * that actually served the request (custom production domain, Vercel preview,
 * or localhost) instead of relying on env vars that are easy to misconfigure.
 */
export async function getRequestOrigin(): Promise<string> {
  const headerStore = await headers();
  const host =
    headerStore.get("x-forwarded-host") ?? headerStore.get("host") ?? "";
  const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");
  const protocol =
    headerStore.get("x-forwarded-proto") ?? (isLocal ? "http" : "https");

  if (host) return `${protocol}://${host}`;
  return getURL();
}
