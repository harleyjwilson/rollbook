import { GAMES_PER_CATALOGUE_PAGE, type CataloguePage } from './game-catalogue-pagination';
import type { CatalogueSearchParams } from './game-catalogue-search-params';

// Pagefind generates the browser module after Astro builds, so it isn't a Vite dependency.
interface PagefindGameSearchApi {
	search(term: string | null, options: {
		filters?: { tag: string[] };
		sort?: { published: 'desc' };
	}): Promise<{ results: PagefindGameMatch[] }>;
}

interface PagefindGameMatch {
	data(): Promise<{
		url: string;
		meta: { title: string; description: string };
		filters: { tag?: string[] };
	}>;
}

/** Search the full Pagefind index, requiring every selected tag; blank queries sort newest first. */
export async function searchGameCatalogue({ query, tags, page }: CatalogueSearchParams): Promise<CataloguePage> {
	const bundleUrl = '/pagefind/pagefind.js';
	const pagefind: PagefindGameSearchApi = await import(/* @vite-ignore */ bundleUrl);
	const { results } = await pagefind.search(query || null, {
		filters: tags.length ? { tag: tags } : undefined,
		sort: query ? undefined : { published: 'desc' },
	});

	const totalGames = results.length;
	const pageCount = Math.max(1, Math.ceil(totalGames / GAMES_PER_CATALOGUE_PAGE));
	const currentPage = Math.min(page, pageCount);
	const start = (currentPage - 1) * GAMES_PER_CATALOGUE_PAGE;
	const games = await Promise.all(results.slice(start, start + GAMES_PER_CATALOGUE_PAGE).map(async (result) => {
		const { url, meta, filters } = await result.data();
		return { url, title: meta.title, description: meta.description, tags: filters.tag ?? [] };
	}));

	return { games, totalGames, currentPage, pageCount };
}
