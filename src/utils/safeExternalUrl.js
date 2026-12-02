/** Allow only secure web links from client-editable content. */
export function getSafeExternalUrl(value) {
  if (typeof value !== "string" || value.length > 2_048) return "";

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

/** Keep email addresses editable while rejecting malformed mailto targets. */
export function getSafeEmailUrl(value) {
  if (typeof value !== "string" || value.length > 254) return "";
  const email = value.trim();

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? `mailto:${email}`
    : "";
}
