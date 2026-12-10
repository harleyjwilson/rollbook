<script lang="ts">
	import { ArrowUpRight } from '@lucide/svelte';
	import type { CollectionEntry } from 'astro:content';

	type GameData = CollectionEntry<'games'>['data'];
	let { instructions, source }: Pick<GameData, 'instructions' | 'source'> = $props();
</script>

{#each instructions as instruction (instruction)}
	<div class="mt-6 border-t pt-5 first:mt-0">
		<h3 class="mb-4 text-base font-semibold wrap-anywhere">{instruction.name}</h3>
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

{#if source}
	<div class="mt-6 border-t pt-4 text-sm">
		<p class="mb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Source</p>
		{#if typeof source === 'string'}
			<p class="wrap-anywhere whitespace-pre-line">{source}</p>
		{:else}
			<a class="wrap-anywhere font-medium underline underline-offset-4" href={source.url} target="_blank" rel="noopener noreferrer">{source.name} <ArrowUpRight class="inline" size={14} aria-hidden="true" /></a>
		{/if}
	</div>
{/if}

{#snippet instructionField(label: string, value: string)}
	<div>
		<dt class="mb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">{label}</dt>
		<dd class="leading-relaxed wrap-anywhere whitespace-pre-line">{value}</dd>
	</div>
{/snippet}
