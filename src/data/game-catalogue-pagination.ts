/** Number of games displayed per static browse or search results page. */
export const GAMES_PER_CATALOGUE_PAGE = 12;

/** Games on one page, with a one-based page number and a total across all pages. */
export interface CataloguePage {
	games: { url: string; title: string; description: string; tags: string[] }[];
	totalGames: number;
	currentPage: number;
	pageCount: number;
}

/** Use two path segments for numbered browse pages so numeric game slugs still work. */
export function getCatalogueBrowseSegment(page: number): string | undefined {
	return page === 1 ? undefined : `page/${page}`;
}

/** Build a static browse link, using the unnumbered URL for page one. */
export function getCatalogueBrowseUrl(page: number): string {
	const segment = getCatalogueBrowseSegment(page);
	return segment ? `/games/${segment}/` : '/games/';
}

/** Format the inclusive range of games on a nonempty page. */
export function formatCatalogueGameRange({ currentPage, games }: CataloguePage): string {
	const firstGame = (currentPage - 1) * GAMES_PER_CATALOGUE_PAGE + 1;
	const lastGame = firstGame + games.length - 1;
	return firstGame === lastGame ? String(firstGame) : `${firstGame}–${lastGame}`;
}

/** Show the first, last, and neighbouring page numbers; use an ellipsis only for gaps of two or more pages. */
export function getCataloguePageNumbers(currentPage: number, pageCount: number): (number | 'ellipsis')[] {
	const maxItems = 7;
	if (pageCount <= maxItems) {
		return Array.from({ length: pageCount }, (_, index) => index + 1);
	}

	// Show extra neighbours near either end, where only one ellipsis is needed.
	const windowStart = Math.max(2, Math.min(currentPage - 1, pageCount - maxItems + 3));
	const windowEnd = Math.min(pageCount - 1, Math.max(currentPage + 1, maxItems - 2));
	const windowPages = Array.from({ length: windowEnd - windowStart + 1 }, (_, index) => windowStart + index);
	const visiblePages = [1, ...windowPages, pageCount];

	return visiblePages.flatMap<number | 'ellipsis'>((page, index) => {
		const previousPage = visiblePages[index - 1];
		if (previousPage === undefined || page - previousPage === 1) return [page];
		return [page - previousPage === 2 ? previousPage + 1 : 'ellipsis', page];
	});
}
