import assert from 'node:assert/strict';
import test from 'node:test';
import { formatCatalogueGameRange, getCatalogueBrowseSegment, getCatalogueBrowseUrl, getCataloguePageNumbers } from './game-catalogue-pagination.ts';

test('short catalogues show every page number', () => {
	assert.deepEqual(getCataloguePageNumbers(2, 3), [1, 2, 3]);
	assert.deepEqual(getCataloguePageNumbers(4, 7), [1, 2, 3, 4, 5, 6, 7]);
});

test('long catalogues keep the current neighbours and both endpoints visible', () => {
	assert.deepEqual(getCataloguePageNumbers(10, 19), [1, 'ellipsis', 9, 10, 11, 'ellipsis', 19]);
	assert.deepEqual(getCataloguePageNumbers(7, 10), [1, 'ellipsis', 6, 7, 8, 9, 10]);
});

test('pagination shows more neighbours near the beginning and end', () => {
	assert.deepEqual(getCataloguePageNumbers(1, 19), [1, 2, 3, 4, 5, 'ellipsis', 19]);
	assert.deepEqual(getCataloguePageNumbers(19, 19), [1, 'ellipsis', 15, 16, 17, 18, 19]);
});

test('static catalogue links use the same path segments as the browse routes', () => {
	assert.equal(getCatalogueBrowseSegment(1), undefined);
	assert.equal(getCatalogueBrowseUrl(1), '/games/');
	assert.equal(getCatalogueBrowseSegment(2), 'page/2');
	assert.equal(getCatalogueBrowseUrl(2), '/games/page/2/');
});

test('the game range is inclusive and uses a single number for a one-game page', () => {
	const game = { url: '/games/example/', title: 'Example', description: 'An example game.', tags: [] };
	assert.equal(formatCatalogueGameRange({ currentPage: 2, pageCount: 2, totalGames: 14, games: [game, game] }), '13–14');
	assert.equal(formatCatalogueGameRange({ currentPage: 2, pageCount: 2, totalGames: 13, games: [game] }), '13');
});
