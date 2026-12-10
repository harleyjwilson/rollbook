<script lang="ts">
	import Badge from './ui/badge/badge.svelte';

	let { tags }: { tags: string[] } = $props();
</script>

<ul aria-label="Game tags" class="flex flex-wrap gap-1.5">
	{#each tags as tag (tag)}
		<li class="min-w-0 max-w-full">
			<Badge variant="secondary" class="h-auto max-w-full wrap-anywhere whitespace-normal">{tag}</Badge>
		</li>
	{/each}
</ul>
