import { type CollectionEntry, getCollection } from "astro:content";
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import { getNoteCategoryUrl } from "@utils/url-utils.ts";

/**
 * Drafts are visible in local development, and can be enabled for a preview
 * build with PUBLIC_SHOW_DRAFTS=true. Production builds filter them out.
 */
export function shouldIncludeDrafts(): boolean {
	return import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_DRAFTS === "true";
}

function sortByDateDesc<T extends { data: { date: Date } }>(items: T[]): T[] {
	return items.sort((a, b) => {
		const dateDiff = b.data.date.getTime() - a.data.date.getTime();
		return dateDiff !== 0 ? dateDiff : 0;
	});
}

/* ------------------------------- Notes ---------------------------------- */

export async function getRawSortedNotes(): Promise<CollectionEntry<"notes">[]> {
	const notes = await getCollection("notes", ({ data }) => {
		return shouldIncludeDrafts() ? true : data.draft !== true;
	});
	return sortByDateDesc(notes);
}

export async function getSortedNotes(): Promise<CollectionEntry<"notes">[]> {
	const sorted = await getRawSortedNotes();

	for (let i = 1; i < sorted.length; i++) {
		sorted[i].data.nextSlug = sorted[i - 1].slug;
		sorted[i].data.nextTitle = sorted[i - 1].data.title;
	}
	for (let i = 0; i < sorted.length - 1; i++) {
		sorted[i].data.prevSlug = sorted[i + 1].slug;
		sorted[i].data.prevTitle = sorted[i + 1].data.title;
	}

	return sorted;
}

export type NoteForList = {
	slug: string;
	data: CollectionEntry<"notes">["data"];
};

export async function getSortedNotesList(): Promise<NoteForList[]> {
	const sortedFullNotes = await getRawSortedNotes();
	return sortedFullNotes.map((note) => ({
		slug: note.slug,
		data: note.data,
	}));
}

export type Tag = {
	name: string;
	count: number;
};

export type Category = {
	name: string;
	count: number;
	url: string;
};

export async function getNoteTagList(): Promise<Tag[]> {
	const notes = await getRawSortedNotes();
	const countMap: Record<string, number> = {};

	notes.forEach((note) => {
		note.data.tags.forEach((tag) => {
			countMap[tag] = (countMap[tag] || 0) + 1;
		});
	});

	const keys = Object.keys(countMap).sort((a, b) =>
		a.toLowerCase().localeCompare(b.toLowerCase()),
	);
	return keys.map((key) => ({ name: key, count: countMap[key] }));
}

export async function getNoteCategoryList(): Promise<Category[]> {
	const notes = await getRawSortedNotes();
	const countMap: Record<string, number> = {};
	const uncategorized = i18n(I18nKey.uncategorized);

	notes.forEach((note) => {
		const category = note.data.category?.trim();
		const key = category || uncategorized;
		countMap[key] = (countMap[key] || 0) + 1;
	});

	const keys = Object.keys(countMap).sort((a, b) =>
		a.toLowerCase().localeCompare(b.toLowerCase()),
	);
	return keys.map((key) => ({
		name: key,
		count: countMap[key],
		url: getNoteCategoryUrl(key === uncategorized ? null : key),
	}));
}

/* ------------------------------ Projects -------------------------------- */

export async function getSortedProjects(): Promise<
	CollectionEntry<"projects">[]
> {
	const projects = await getCollection("projects", ({ data }) => {
		return shouldIncludeDrafts() ? true : data.draft !== true;
	});
	return sortByDateDesc(projects);
}

export async function getFeaturedProjects(
	limit = 4,
): Promise<CollectionEntry<"projects">[]> {
	const projects = await getSortedProjects();
	return projects.filter((project) => project.data.featured).slice(0, limit);
}

export type ProjectForList = {
	slug: string;
	data: CollectionEntry<"projects">["data"];
};

export async function getSortedProjectsList(): Promise<ProjectForList[]> {
	const projects = await getSortedProjects();
	return projects.map((project) => ({
		slug: project.slug,
		data: project.data,
	}));
}

export async function getProjectTagList(): Promise<Tag[]> {
	const projects = await getSortedProjects();
	const countMap: Record<string, number> = {};

	projects.forEach((project) => {
		project.data.tags.forEach((tag) => {
			countMap[tag] = (countMap[tag] || 0) + 1;
		});
	});

	const keys = Object.keys(countMap).sort((a, b) =>
		a.toLowerCase().localeCompare(b.toLowerCase()),
	);
	return keys.map((key) => ({ name: key, count: countMap[key] }));
}

/* ------------------------------- Gallery -------------------------------- */

export async function getSortedGallery(): Promise<
	CollectionEntry<"gallery">[]
> {
	const gallery = await getCollection("gallery", ({ data }) => {
		return shouldIncludeDrafts() ? true : data.draft !== true;
	});
	return sortByDateDesc(gallery);
}

export type GalleryForList = {
	slug: string;
	data: CollectionEntry<"gallery">["data"];
};

export async function getSortedGalleryList(): Promise<GalleryForList[]> {
	const gallery = await getSortedGallery();
	return gallery.map((item) => ({
		slug: item.slug,
		data: item.data,
	}));
}

/* ------------------------ Legacy compatibility -------------------------- */

export async function getSortedPosts() {
	return getSortedNotes();
}

export async function getSortedPostsList() {
	return getSortedNotesList();
}

export async function getTagList() {
	return getNoteTagList();
}

export async function getCategoryList() {
	return getNoteCategoryList();
}
