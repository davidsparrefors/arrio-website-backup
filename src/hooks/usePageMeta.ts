import { useEffect } from "react";

const BASE_URL = "https://arrio.ai";

interface PageMeta {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
}

function setOrCreateMeta(name: string, content: string, property?: boolean) {
  const attr = property ? "property" : "name";
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function usePageMeta({ path, title, description, noindex }: PageMeta) {
  useEffect(() => {
    const href = `${BASE_URL}${path}`;

    // Title
    document.title = title;

    // Meta description
    setOrCreateMeta("description", description);

    // Canonical
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);

    // Open Graph
    setOrCreateMeta("og:title", title, true);
    setOrCreateMeta("og:description", description, true);
    setOrCreateMeta("og:url", href, true);

    // Twitter
    setOrCreateMeta("twitter:title", title, true);
    setOrCreateMeta("twitter:description", description, true);

    // Noindex
    if (noindex) {
      setOrCreateMeta("robots", "noindex, nofollow");
    } else {
      const robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
      if (robotsMeta) robotsMeta.remove();
    }

    return () => {
      // Reset title on unmount to default
      document.title = "Arrio: Software Visibility in the AI Era";
    };
  }, [path, title, description, noindex]);
}
