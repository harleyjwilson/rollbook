import assert from 'node:assert/strict';
import test from 'node:test';
import { getCatalogueSearchUrl, readCatalogueSearchParams } from './game-catalogue-search-params.ts';

test('catalogue search URLs round-trip a query, repeated tags, and a separate results page', () => {
	const search = { query: 'guard retention', tags: ['Open Guard', 'A&B'], page: 2 };
	const url = getCatalogueSearchUrl(search);
	assert.equal(url, '/games/?q=guard+retention&tag=Open+Guard&tag=A%26B&page=2');
	assert.deepEqual(readCatalogueSearchParams(new URL(url, 'https://rollbook.fyi').searchParams), search);
});

test('catalogue search ignores duplicate and blank tags and falls back to page one for invalid pages', () => {
	for (const page of ['0', '-2', '2.5', '9007199254740992', 'invalid']) {
		assert.deepEqual(readCatalogueSearchParams(new URLSearchParams(`q=+guard+&tag=Open+Guard&tag=Open+Guard&tag=+&page=${page}`)), {
			query: 'guard',
			tags: ['Open Guard'],
			page: 1,
		});
	}
});

test('catalogue URLs keep unfiltered page numbers and omit the page parameter on page one', () => {
	assert.equal(getCatalogueSearchUrl({ query: '', tags: ['Open Guard'], page: 1 }), '/games/?tag=Open+Guard');
	assert.equal(getCatalogueSearchUrl({ query: '', tags: [], page: 1 }), '/games/');
	assert.equal(getCatalogueSearchUrl({ query: '', tags: [], page: 4 }), '/games/?page=4');
	assert.deepEqual(readCatalogueSearchParams(new URLSearchParams('page=4')), { query: '', tags: [], page: 4 });
});
