import { type CollectionEntry, getCollection } from "astro:content";
import { collectionDateSort } from "@/utils/date";

export type ProjectStatus = CollectionEntry<"project">["data"]["status"];

/** Label per status — single source of truth for the home list and the index. */
export const PROJECT_STATUS: Record<ProjectStatus, string> = {
	building: "Building",
	shipped: "Shipped",
	ongoing: "Ongoing",
	experiment: "Experiment",
	contributed: "Contributed",
};

/**
 * Projects in display order: pinned ones by `order`, then the rest newest first.
 * Drafts are filtered out in production (mirrors getAllPosts).
 */
export async function getAllProjects(): Promise<CollectionEntry<"project">[]> {
	const projects = await getCollection("project", ({ data }) => {
		return import.meta.env.PROD ? !data.draft : true;
	});
	return projects.sort((a, b) => {
		const aOrder = a.data.order ?? Number.POSITIVE_INFINITY;
		const bOrder = b.data.order ?? Number.POSITIVE_INFINITY;
		if (aOrder !== bOrder) return aOrder - bOrder;
		return collectionDateSort(a, b);
	});
}
