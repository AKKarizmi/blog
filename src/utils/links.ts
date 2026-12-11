export const VOLUNTEER_FORM_URL = "https://forms.foroz.me/volunteer/";

/** Only explicit web URLs and local paths are navigable content links. */
export function safeLink(value: string | undefined): string | undefined {
  const url = value?.trim();
  if (!url || url === '#' || /[\\\s]/.test(url) || Array.from(url).some(char => char.charCodeAt(0) < 32)) return undefined;
  const legacyVolunteer = /^\/volunteer_form\/?(?=[?#]|$)/.exec(url);
  if (legacyVolunteer) return VOLUNTEER_FORM_URL + url.slice(legacyVolunteer[0].length);
  if (url.startsWith('/') && !url.startsWith('//')) return url;
  if (/^#[a-z][\w-]*$/i.test(url)) return `/${url}`;
  try {
    const parsed = new URL(url);
    if (!['https:', 'http:'].includes(parsed.protocol)) return undefined;
    if (parsed.hostname === "volunteer.foroz.me") {
      const slug = /^\/forms\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/.exec(parsed.pathname)?.[1];
      if (parsed.pathname === "/" || slug === "volunteer") return VOLUNTEER_FORM_URL + parsed.search + parsed.hash;
      if (slug && !["admission", "api", "apply", "assets", "auth", "form-preview", "forms", "static", "verify-credential"].includes(slug)) {
        return new URL(`/${slug}/${parsed.search}${parsed.hash}`, VOLUNTEER_FORM_URL).href;
      }
    }
    return parsed.href;
  } catch { return undefined; }
}
export const isExternal = (url: string) => /^https?:/i.test(url);
