<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import type { CataloguePage } from '../data/game-catalogue-pagination';
	import GameTags from './GameTags.svelte';

	let { games }: { games: CataloguePage['games'] } = $props();
	const listId = $props.id();
</script>

<ul aria-label="Games" role="list" class="divide-y border-y">
	{#each games as game, index (game.url)}
		{@const titleId = `${listId}-game-${index + 1}`}
		<li>
			<a
				href={game.url}
				aria-labelledby={titleId}
				class="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-2 py-5 hover:bg-muted/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:px-3"
			>
				<div class="wrap-anywhere">
					<h2 id={titleId} class="text-xl font-semibold tracking-tight underline-offset-4 group-hover:underline group-focus-visible:underline">{game.title}</h2>
					<p class="mt-1 line-clamp-2 max-w-3xl leading-relaxed whitespace-pre-line text-muted-foreground">{game.description}</p>
					{#if game.tags.length}
						<div class="mt-3"><GameTags tags={game.tags} /></div>
					{/if}
				</div>
				<ArrowRight size={18} aria-hidden="true" class="text-muted-foreground" />
			</a>
		</li>
	{/each}
</ul>
