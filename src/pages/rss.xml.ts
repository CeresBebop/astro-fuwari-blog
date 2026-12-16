import rss from "@astrojs/rss";
import { getSortedNotes, getSortedProjects } from "@utils/content-utils";
import { getNoteUrlBySlug, getProjectUrlBySlug } from "@utils/url-utils";
import type { APIContext } from "astro";
import { siteConfig } from "@/config";

type FeedItem = {
	title: string;
	pubDate: Date;
	description: string;
	link: string;
};

function stripInvalidXmlChars(str: string): string {
	return str.replace(
		// biome-ignore lint/suspicious/noControlCharactersInRegex: https://www.w3.org/TR/xml/#charsets
		/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F\uFDD0-\uFDEF\uFFFE\uFFFF]/g,
		"",
	);
}

export async function GET(context: APIContext) {
	const [notes, projects] = await Promise.all([
		getSortedNotes(),
		getSortedProjects(),
	]);

	const items: FeedItem[] = [
		...notes.map((note) => ({
			title: note.data.title,
			pubDate: note.data.date,
			description: stripInvalidXmlChars(note.data.summary || ""),
			link: getNoteUrlBySlug(note.slug),
		})),
		...projects.map((project) => ({
			title: project.data.title,
			pubDate: project.data.date,
			description: stripInvalidXmlChars(project.data.summary || ""),
			link: getProjectUrlBySlug(project.slug),
		})),
	].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

	return rss({
		title: siteConfig.title,
		description: siteConfig.subtitle || "No description",
		site: context.site ?? "https://example.com",
		items,
		customData: `<language>${siteConfig.lang}</language>`,
	});
}
