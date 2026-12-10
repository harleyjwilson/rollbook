import assert from 'node:assert/strict';
import test from 'node:test';
import { getCataloguePageNumbers, getCataloguePageSegment, getCataloguePageUrl } from './game-catalogue-pagination.ts';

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

test('catalogue links use the same page segments as the static routes', () => {
	assert.equal(getCataloguePageSegment(1), undefined);
	assert.equal(getCataloguePageUrl(1), '/games/');
	assert.equal(getCataloguePageSegment(2), 'page/2');
	assert.equal(getCataloguePageUrl(2), '/games/page/2/');
});
