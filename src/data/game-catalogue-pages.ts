import type { GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { GAMES_PER_CATALOGUE_PAGE, getCatalogueBrowseSegment, type CataloguePage } from './game-catalogue-pagination';

/** Generate static browse pages, sorted newest first, with no path segment for page one. */
export const getCatalogueBrowsePaths = (async () => {
	const games = await getCollection('games');
	games.sort((a, b) => Date.parse(b.data.publishedAt) - Date.parse(a.data.publishedAt) || a.id.localeCompare(b.id));
	const catalogueTags = [...new Set(games.flatMap(({ data }) => data.tags ?? []))].sort((a, b) => a.localeCompare(b, 'en'));

	const totalGames = games.length;
	const pageCount = Math.max(1, Math.ceil(totalGames / GAMES_PER_CATALOGUE_PAGE));

	return Array.from({ length: pageCount }, (_, pageIndex) => {
		const currentPage = pageIndex + 1;
		const start = pageIndex * GAMES_PER_CATALOGUE_PAGE;
		const cataloguePage: CataloguePage = {
			games: games.slice(start, start + GAMES_PER_CATALOGUE_PAGE).map(({ id, data }) => ({
				url: `/games/${id}/`,
				title: data.title,
				description: data.description,
				tags: data.tags ?? [],
			})),
			totalGames,
			currentPage,
			pageCount,
		};
		return {
			params: { page: getCatalogueBrowseSegment(currentPage) },
			props: { cataloguePage, catalogueTags },
		};
	});
}) satisfies GetStaticPaths;
