import path from "node:path";
import type { ImageMetadata } from "astro";
import type { CollectionEntry } from "astro:content";
import { getDir } from "./url-utils";

/**
 * Gallery images can live next to the Markdown entry (src/content/gallery),
 * in the shared src/assets/gallery folder, in public/ (leading "/"), or on
 * an external HTTPS image host. Only image files are eagerly imported.
 */
const localGalleryImages = import.meta.glob<ImageMetadata>(
	[
		"../assets/gallery/**/*.{jpg,jpeg,png,webp,avif,gif,svg}",
		"../content/gallery/**/*.{jpg,jpeg,png,webp,avif,gif,svg}",
	],
	{ eager: true, import: "default" },
);

const EXTERNAL_RE = /^(https?:)?\/\//i;

/**
 * Prefixes a public asset URL with Astro's configured base path.
 * Already-prefixed URLs and remote/data URLs are left untouched.
 */
export function toPublicUrl(src: string): string {
	if (
		EXTERNAL_RE.test(src) ||
		src.startsWith("data:") ||
		src.startsWith("blob:")
	) {
		return src;
	}

	const base = import.meta.env.BASE_URL.replace(/\/$/, "");
	if (!base) return src;
	if (src === base || src.startsWith(`${base}/`)) return src;
	return `${base}${src.startsWith("/") ? "" : "/"}${src}`;
}

/**
 * Resolves the gallery frontmatter `image` field to either a build-time
 * ImageMetadata (local, optimizable) or a URL string (remote/public).
 */
export function resolveGalleryImage(
	src: string,
	entryId: string,
): ImageMetadata | string {
	if (EXTERNAL_RE.test(src) || src.startsWith("data:") || src.startsWith("blob:")) {
		return src;
	}
	if (src.startsWith("/")) {
		return toPublicUrl(src);
	}

	const basePath = path.posix.join("/src/content/gallery/", getDir(entryId));
	const normalized = path.posix.normalize(path.posix.join(basePath, src));
	const key = path.posix.relative("/src/utils", normalized);
	const image = localGalleryImages[key];

	if (!image) {
		console.error(
			`[gallery] Image not found: "${src}" (resolved: "${normalized}", glob key: "${key}"). ` +
				'Put local images in src/assets/gallery/ or use an HTTPS URL.',
		);
		return toPublicUrl(src);
	}

	return image;
}

export function getGalleryFullSrc(image: ImageMetadata | string): string {
	return typeof image === "string" ? toPublicUrl(image) : toPublicUrl(image.src);
}

export function resolveGalleryEntryImage(entry: CollectionEntry<"gallery">) {
	const image = resolveGalleryImage(entry.data.image, entry.id);
	return {
		image,
		fullSrc: getGalleryFullSrc(image),
	};
}
