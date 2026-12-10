<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import type { CollectionEntry } from 'astro:content';
	import GameCard from './GameCard.svelte';
	import { buttonVariants } from './ui/button/button.svelte';

	let { exampleGame }: { exampleGame?: CollectionEntry<'games'>['data'] } = $props();
</script>

<section class="max-w-4xl pt-5 pb-16 sm:pt-6 sm:pb-24">
	<h1 class="text-4xl leading-[1.08] font-semibold tracking-[-0.065em] sm:text-6xl lg:text-7xl">Training games worth sharing</h1>
	<p class="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">Give each player a goal, set a few rules, and let them find their own solutions against a partner who’s trying to solve a different problem. Rollbook starts with a Brazilian Jiu-Jitsu game you can try with a training partner.</p>
	<div class="mt-8 flex flex-wrap gap-3">
		<a class={buttonVariants({ size: 'lg' })} href="/games/">Browse games <ArrowRight size={16} aria-hidden="true" /></a>
		{#if exampleGame}
			<a class={buttonVariants({ variant: 'outline', size: 'lg' })} href="#example">See an example</a>
		{/if}
	</div>
</section>

<section id="how" class={['grid gap-10 border-t py-14 md:gap-16 md:py-20', exampleGame && 'md:grid-cols-[0.9fr_1.1fr]']}>
	<div class="max-w-2xl">
		<h2 class="text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">Set the problem, not the solution</h2>
		<p class="mt-5 leading-relaxed text-muted-foreground">Rollbook games use a constraints-led approach, grounded in ecological dynamics. Instead of drilling static moves, you shape what players can do by changing where they start, what they’re trying to accomplish, or which actions are allowed.</p>
		<ol class="mt-6 divide-y border-y">
			<li class="flex gap-5 py-4"><span class="text-sm text-muted-foreground">01</span><div><strong class="text-sm">Set the scene</strong><p class="mt-1 text-sm text-muted-foreground">Where do the players start, and what situation are they exploring?</p></div></li>
			<li class="flex gap-5 py-4"><span class="text-sm text-muted-foreground">02</span><div><strong class="text-sm">Give each player a goal</strong><p class="mt-1 text-sm text-muted-foreground">What are they trying to do? What rules keep the game focused? Are there clear win conditions?</p></div></li>
			<li class="flex gap-5 py-4"><span class="text-sm text-muted-foreground">03</span><div><strong class="text-sm">Try it on the mats</strong><p class="mt-1 text-sm text-muted-foreground">Play a round, then adjust the rules if the game isn’t bringing out the problem you want to explore.</p></div></li>
		</ol>
	</div>

	{#if exampleGame}
		<GameCard game={exampleGame} id="example" />
	{/if}
</section>
