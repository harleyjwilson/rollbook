/** URL state for catalogue search; page numbers are one-based. */
export interface CatalogueSearchParams {
	query: string;
	tags: string[];
	page: number;
}

/** Read a shareable catalogue search URL, ignoring invalid page numbers and duplicate tags. */
export function readCatalogueSearchParams(params: URLSearchParams): CatalogueSearchParams {
	const page = Number(params.get('page'));
	return {
		query: params.get('q')?.trim() ?? '',
		tags: [...new Set(params.getAll('tag').filter((tag) => tag.trim()))],
		page: Number.isSafeInteger(page) && page > 0 ? page : 1,
	};
}

/** Build a shareable catalogue URL for any page of Pagefind results, omitting page one. */
export function getCatalogueSearchUrl({ query, tags, page }: CatalogueSearchParams): string {
	const params = new URLSearchParams();
	if (query) params.set('q', query);
	for (const tag of tags) params.append('tag', tag);
	if (page > 1) params.set('page', String(page));
	return params.size ? `/games/?${params}` : '/games/';
}
