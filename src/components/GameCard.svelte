<script lang="ts">
	import type { CollectionEntry } from 'astro:content';
	import GameInstructions from './GameInstructions.svelte';
	import GameTags from './GameTags.svelte';
	import Card from './ui/card/card.svelte';
	import CardHeader from './ui/card/card-header.svelte';
	import CardTitle from './ui/card/card-title.svelte';
	import CardDescription from './ui/card/card-description.svelte';
	import CardContent from './ui/card/card-content.svelte';

	let { game, id }: { game: CollectionEntry<'games'>['data']; id?: string } = $props();
</script>

<Card {id} class="scroll-mt-24 self-start shadow-sm">
	<CardHeader>
		<CardTitle class="text-2xl tracking-tight wrap-anywhere"><h2>{game.title}</h2></CardTitle>
		{#if game.tags?.length}
			<div class="mt-1"><GameTags tags={game.tags} /></div>
		{/if}
		<CardDescription class="mt-1 leading-relaxed wrap-anywhere whitespace-pre-line">{game.description}</CardDescription>
	</CardHeader>
	<CardContent>
		<GameInstructions instructions={game.instructions} source={game.source} />
	</CardContent>
</Card>
