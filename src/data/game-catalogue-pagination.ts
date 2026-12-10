/** Use a second path segment for page numbers so numeric game slugs stay valid. */
export function getCataloguePageSegment(page: number) {
	return page === 1 ? undefined : `page/${page}`;
}

/** Link to a catalogue page, using the unnumbered URL for page one. */
export function getCataloguePageUrl(page: number) {
	const segment = getCataloguePageSegment(page);
	return segment ? `/games/${segment}/` : '/games/';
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
