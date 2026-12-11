<script lang="ts">
	import { onMount } from 'svelte';
	import { formatCatalogueGameRange, type CataloguePage } from '../data/game-catalogue-pagination';
	import { searchGameCatalogue } from '../data/game-catalogue-search';
	import { getCatalogueSearchUrl, readCatalogueSearchParams, type CatalogueSearchParams } from '../data/game-catalogue-search-params';
	import GameCatalogueList from './GameCatalogueList.svelte';
	import GameCataloguePagination from './GameCataloguePagination.svelte';
	import GameCatalogueTagFilters from './GameCatalogueTagFilters.svelte';
	import Button from './ui/button/button.svelte';

	type CatalogueView =
		| { kind: 'loading' }
		| { kind: 'ready'; criteria: CatalogueSearchParams; result: CataloguePage }
		| { kind: 'error' };

	let { catalogueTags }: { catalogueTags: string[] } = $props();
	let query = $state('');
	let selectedTags = $state.raw<string[]>([]);
	let view = $state.raw<CatalogueView>({ kind: 'loading' });
	let resultStatus: HTMLParagraphElement;
	let latestRequest = 0;

	const displayedPage = $derived(view.kind === 'ready' ? view.result : undefined);
	const isFiltered = $derived(view.kind === 'ready' && Boolean(view.criteria.query || view.criteria.tags.length));

	async function restoreCatalogueSearch() {
		const request = ++latestRequest;
		const criteria = readCatalogueSearchParams(new URLSearchParams(window.location.search));
		query = criteria.query;
		selectedTags = criteria.tags;

		view = { kind: 'loading' };
		try {
			const result = await searchGameCatalogue(criteria);
			if (request !== latestRequest) return;

			if (result.currentPage !== criteria.page) {
				criteria.page = result.currentPage;
				window.history.replaceState(null, '', getCatalogueSearchUrl(criteria));
			}
			view = { kind: 'ready', criteria, result };
		} catch {
			if (request === latestRequest) view = { kind: 'error' };
		}
	}

	function navigateCatalogueSearch(criteria: CatalogueSearchParams) {
		const href = getCatalogueSearchUrl(criteria);
		if (href !== window.location.pathname + window.location.search) {
			window.history.pushState(null, '', href);
		}
		void restoreCatalogueSearch();
	}

	function searchFromFirstPage() {
		navigateCatalogueSearch({ query: query.trim(), tags: selectedTags, page: 1 });
	}

	function toggleCatalogueTag(tag: string, checked: boolean) {
		selectedTags = checked ? [...selectedTags, tag] : selectedTags.filter((selected) => selected !== tag);
		searchFromFirstPage();
	}

	function clearCatalogueSearch() {
		query = '';
		selectedTags = [];
		searchFromFirstPage();
	}

	function navigateCataloguePage(event: MouseEvent, criteria: CatalogueSearchParams) {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		navigateCatalogueSearch(criteria);
		resultStatus?.focus();
	}

	onMount(() => {
		void restoreCatalogueSearch();
		return () => { latestRequest++; };
	});
</script>

<svelte:window onpopstate={restoreCatalogueSearch} />

<form
	role="search"
	aria-label="Game catalogue"
	class="mt-8 space-y-4 rounded-lg border p-4 sm:p-5"
	onsubmit={(event) => { event.preventDefault(); searchFromFirstPage(); }}
>
	<div>
		<div class="flex items-center justify-between gap-3">
			<label for="catalogue-query" class="text-sm font-semibold">Search games</label>
			<Button variant="ghost" size="sm" onclick={clearCatalogueSearch} disabled={!query && !selectedTags.length && !isFiltered}>Clear all</Button>
		</div>
		<div class="relative mt-2">
			<input
				id="catalogue-query"
				type="search"
				name="q"
				bind:value={query}
				placeholder="Title, tag, or instruction"
				class="h-11 w-full rounded-md border bg-background pr-20 pl-3 text-sm focus-visible:outline-2 focus-visible:outline-ring"
			/>
			<Button type="submit" size="sm" class="absolute inset-y-0 right-1.5 my-auto active:not-aria-[haspopup]:translate-y-0">Search</Button>
		</div>
	</div>

	{#if catalogueTags.length}
		<GameCatalogueTagFilters tags={catalogueTags} {selectedTags} onTagToggle={toggleCatalogueTag} />
	{/if}
</form>

<p bind:this={resultStatus} role="status" tabindex="-1" class="mt-8 mb-3 text-sm text-muted-foreground">
	{#if view.kind === 'loading'}
		Loading games…
	{:else if view.kind === 'error'}
		The catalogue could not load. Try searching again.
	{:else if !view.result.totalGames}
		{isFiltered ? 'No games match your search or tags.' : 'No games have been added yet.'}
	{:else if view.result.totalGames === 1}
		{isFiltered ? '1 matching game' : '1 game'}
	{:else}
		Showing {formatCatalogueGameRange(view.result)} of {view.result.totalGames} {isFiltered ? 'matching games' : 'games'}
	{/if}
</p>

{#if displayedPage?.games.length}
	<GameCatalogueList games={displayedPage.games} />
{/if}

{#if view.kind === 'ready' && view.result.pageCount > 1}
	{@const criteria = view.criteria}
	<GameCataloguePagination
		currentPage={view.result.currentPage}
		pageCount={view.result.pageCount}
		pageUrl={(page) => getCatalogueSearchUrl({ ...criteria, page })}
		onPageClick={(event, page) => navigateCataloguePage(event, { ...criteria, page })}
	/>
{/if}
