import type { GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { getCataloguePageSegment } from './game-catalogue-pagination';

const gamesPerPage = 12;

/** Build catalogue pages of 12 games, newest first, with no page number on the first URL. */
export const getGameCataloguePaths = (async () => {
	const games = await getCollection('games');
	games.sort((a, b) => Date.parse(b.data.publishedAt) - Date.parse(a.data.publishedAt) || a.id.localeCompare(b.id));

	const totalGames = games.length;
	const pageCount = Math.max(1, Math.ceil(totalGames / gamesPerPage));

	return Array.from({ length: pageCount }, (_, startPageIndex) => {
		const currentPage = startPageIndex + 1;
		const start = startPageIndex * gamesPerPage;
		return {
			params: { page: getCataloguePageSegment(currentPage) },
			props: {
				games: games.slice(start, start + gamesPerPage),
				firstGame: start + 1,
				totalGames,
				currentPage,
				pageCount,
			},
		};
	});
}) satisfies GetStaticPaths;
