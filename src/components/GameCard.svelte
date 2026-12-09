<script lang="ts">
	import { ArrowUpRight } from '@lucide/svelte';
	import type { CollectionEntry } from 'astro:content';
	import Badge from './ui/badge/badge.svelte';
	import Card from './ui/card/card.svelte';
	import CardHeader from './ui/card/card-header.svelte';
	import CardTitle from './ui/card/card-title.svelte';
	import CardDescription from './ui/card/card-description.svelte';
	import CardContent from './ui/card/card-content.svelte';

	let { game, id }: { game: CollectionEntry<'games'>['data']; id?: string } = $props();
</script>

<Card {id} class="scroll-mt-24 self-start shadow-sm">
	<CardHeader>
		<CardTitle class="text-2xl tracking-tight"><h2>{game.title}</h2></CardTitle>
		{#if game.tags?.length}
			<ul aria-label="Game tags" class="mt-1 flex flex-wrap gap-1.5">
				{#each game.tags as tag (tag)}
					<li class="min-w-0 max-w-full">
						<Badge variant="secondary" class="h-auto max-w-full wrap-anywhere whitespace-normal">{tag}</Badge>
					</li>
				{/each}
			</ul>
		{/if}
		<CardDescription class="mt-1 leading-relaxed">{game.description}</CardDescription>
	</CardHeader>
	<CardContent>
		{#each game.instructions as instruction (instruction)}
			<div class="mt-6 border-t pt-5 first:mt-0">
				<h3 class="mb-4 text-base font-semibold">{instruction.name}</h3>
				<dl class="grid gap-4 text-sm sm:grid-cols-2">
					{@render instructionField('Starting condition', instruction.startingCondition)}
					{@render instructionField('Tasks', instruction.tasks)}
					{#if instruction.winConditions}
						{@render instructionField('Win conditions', instruction.winConditions)}
					{/if}
					{#if instruction.constraints}
						{@render instructionField('Constraints', instruction.constraints)}
					{/if}
				</dl>
			</div>
		{/each}
		{#if game.source}
			<div class="mt-6 border-t pt-4 text-sm">
				<p class="mb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Source</p>
				{#if typeof game.source === 'string'}
					<p class="wrap-anywhere">{game.source}</p>
				{:else}
					<a class="inline-flex items-center gap-1 font-medium underline underline-offset-4" href={game.source.url} target="_blank" rel="noopener noreferrer">{game.source.name} <ArrowUpRight size={14} aria-hidden="true" /></a>
				{/if}
			</div>
		{/if}
	</CardContent>
</Card>

{#snippet instructionField(label: string, value: string)}
	<div>
		<dt class="mb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">{label}</dt>
		<dd class="leading-relaxed">{value}</dd>
	</div>
{/snippet}
