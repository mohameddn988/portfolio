import type { Metadata } from "next";
import en from "@/messages/en.json";

export const SITE_URL = "https://mohamed.deneche.me";
export const PERSON_ID = `${SITE_URL}/#person`;

export const shareImage = {
  url: "/LinkPreviewImage.png",
  secureUrl: "/LinkPreviewImage.png",
  width: 1200,
  height: 630,
  alt: "Mohamed Deneche - Full-Stack & Mobile Developer Portfolio",
  type: "image/png",
};

/** Absolute URL for a site path. Encodes spaces in screenshot file names. */
export function absoluteUrl(path: string): string {
  return encodeURI(`${SITE_URL}${path}`);
}

/** Server-side lookup of an English message, for text crawlers read. */
export function translate(key: string): string {
  const value = key
    .split(".")
    .reduce<unknown>(
      (node, part) =>
        typeof node === "object" && node !== null
          ? (node as Record<string, unknown>)[part]
          : undefined,
      en,
    );
  return typeof value === "string" ? value : key;
}

export function firstSentence(text: string): string {
  return text.split(/(?<=\.)\s/)[0];
}

/** Cuts text at a word boundary so it fits a search result snippet. */
export function truncate(text: string, max = 160): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}…`;
}

/**
 * Title and description for one page, including link previews. A nested
 * openGraph or twitter object replaces the root layout's whole object, so the
 * shared fields are repeated here.
 */
export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_US",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage.url],
    },
  };
}
