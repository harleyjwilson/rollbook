<script lang="ts">
	import { ChevronLeft, ChevronRight } from '@lucide/svelte';
	import { getCataloguePageNumbers } from '../data/game-catalogue-pagination';
	import { buttonVariants } from './ui/button/button.svelte';

	interface Props {
		currentPage: number;
		pageCount: number;
		pageUrl: (page: number) => string;
		onPageClick?: (event: MouseEvent, page: number) => void;
	}

	let { currentPage, pageCount, pageUrl, onPageClick }: Props = $props();
	const pageNumbers = $derived(getCataloguePageNumbers(currentPage, pageCount));
	const controlSize = 'h-9 min-w-7 px-1 tabular-nums sm:min-w-9';
	const pageLink = buttonVariants({ variant: 'ghost', class: controlSize });
	const currentPageIndicator = buttonVariants({ class: `${controlSize} pointer-events-none` });
	const placeholder = `inline-flex items-center justify-center text-sm text-muted-foreground ${controlSize}`;
</script>

<nav aria-label="Catalogue pages" class="mt-6">
	<ul role="list" class="flex flex-wrap items-center justify-center gap-px sm:gap-1">
		<li>
			{#if currentPage > 1}
				<a class={pageLink} href={pageUrl(currentPage - 1)} onclick={(event) => onPageClick?.(event, currentPage - 1)} rel="prev" aria-label="Previous page">
					<ChevronLeft aria-hidden="true" />
				</a>
			{:else}
				<span class={[placeholder, 'opacity-40']} aria-hidden="true"><ChevronLeft size={16} /></span>
			{/if}
		</li>
		{#each pageNumbers as page, index (typeof page === 'number' ? page : `ellipsis-${index}`)}
			<li aria-hidden={page === 'ellipsis' ? 'true' : undefined}>
				{#if page === 'ellipsis'}
					<span class={placeholder}>…</span>
				{:else if page === currentPage}
					<span class={currentPageIndicator} aria-current="page"><span class="sr-only">Page </span>{page}</span>
				{:else}
					<a class={pageLink} href={pageUrl(page)} onclick={(event) => onPageClick?.(event, page)} aria-label={`Page ${page}`}>{page}</a>
				{/if}
			</li>
		{/each}
		<li>
			{#if currentPage < pageCount}
				<a class={pageLink} href={pageUrl(currentPage + 1)} onclick={(event) => onPageClick?.(event, currentPage + 1)} rel="next" aria-label="Next page">
					<ChevronRight aria-hidden="true" />
				</a>
			{:else}
				<span class={[placeholder, 'opacity-40']} aria-hidden="true"><ChevronRight size={16} /></span>
			{/if}
		</li>
	</ul>
</nav>
