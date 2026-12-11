<script lang="ts">
	import Badge from './ui/badge/badge.svelte';

	let { tags, indexForSearch = false }: { tags: string[]; indexForSearch?: boolean } = $props();
</script>

<ul aria-label="Game tags" class="flex flex-wrap gap-1.5">
	{#each tags as tag (tag)}
		<li
			class="min-w-0 max-w-full"
			data-pagefind-filter={indexForSearch ? 'tag[data-game-tag]' : undefined}
			data-game-tag={indexForSearch ? tag : undefined}
		>
			<Badge variant="secondary" class="h-auto max-w-full wrap-anywhere whitespace-normal">{tag}</Badge>
		</li>
	{/each}
</ul>
