<script lang="ts">
	import { X } from '@lucide/svelte';
	import Button from './ui/button/button.svelte';

	interface Props {
		tags: string[];
		selectedTags: string[];
		onTagToggle: (tag: string, checked: boolean) => void;
	}

	let { tags, selectedTags, onTagToggle }: Props = $props();
	let expanded = $state(false);
	let firstTagRow = $state.raw({ count: Infinity, height: 0 });
	const tagListId = $props.id();
	const hasMoreTags = $derived(firstTagRow.count < tags.length);
	const collapsed = $derived(hasMoreTags && !expanded);

	function removeActiveTag(tag: string, button: HTMLElement) {
		const item = button.parentElement;
		const adjacentButton = (item?.nextElementSibling ?? item?.previousElementSibling)?.querySelector('button');
		const firstTagControl = button.closest('fieldset')?.querySelector<HTMLElement>('button[aria-controls], input[type="checkbox"]');
		onTagToggle(tag, false);
		// Keep keyboard focus in the filters when the active tag button disappears.
		(adjacentButton ?? firstTagControl)?.focus();
	}

	function observeFirstTagRow(container: HTMLDivElement) {
		const labels = [...container.querySelectorAll<HTMLLabelElement>(':scope > label')];
		const firstLabel = labels[0];
		if (!firstLabel) return;

		function measureFirstTagRow() {
			const rowTop = firstLabel.offsetTop;
			const nextRowIndex = labels.findIndex((label) => label.offsetTop > rowTop);
			firstTagRow = {
				count: nextRowIndex === -1 ? labels.length : nextRowIndex,
				height: firstLabel.getBoundingClientRect().height,
			};
		}

		// Hidden rows stay in the layout so we can measure again after resizing or a font change.
		const observer = new ResizeObserver(measureFirstTagRow);
		observer.observe(container);
		for (const label of labels) observer.observe(label);
		measureFirstTagRow();
		return () => observer.disconnect();
	}
</script>

<fieldset class="min-w-0">
	<legend class="sr-only">Tags</legend>
	<div class="mb-2 flex min-h-8 items-center justify-between gap-2">
		<span aria-hidden="true" class="text-sm font-semibold">Tags</span>
		{#if hasMoreTags}
			<Button
				variant="ghost"
				size="sm"
				aria-controls={tagListId}
				aria-expanded={expanded}
				onclick={() => { expanded = !expanded; }}
			>
				{expanded ? 'Show fewer tags' : 'Show all tags'}
			</Button>
		{/if}
	</div>

	{#if selectedTags.length}
		<div class="mb-3 flex flex-wrap items-center gap-2">
			<span aria-hidden="true" class="text-sm text-muted-foreground">Active tags:</span>
			<ul role="list" aria-label="Active tags" class="flex min-w-0 flex-wrap gap-1.5">
				{#each selectedTags as tag (tag)}
					<li class="min-w-0 max-w-full">
						<Button
							variant="secondary"
							size="xs"
							class="h-auto min-h-6 max-w-full gap-1 py-0.5 whitespace-normal"
							aria-label={`Remove tag: ${tag}`}
							onclick={(event) => removeActiveTag(tag, event.currentTarget)}
						>
							<span class="min-w-0 wrap-anywhere">{tag}</span>
							<X aria-hidden="true" class="size-3" />
						</Button>
					</li>
				{/each}
			</ul>
		</div>
	{/if}

	<div id={tagListId} class={collapsed ? 'overflow-hidden' : undefined} style:max-height={collapsed ? `${firstTagRow.height}px` : undefined}>
		<div class="relative flex flex-wrap gap-2" {@attach observeFirstTagRow}>
			{#each tags as tag, index (tag)}
				<label class={[
					'inline-flex min-h-9 max-w-full cursor-pointer items-center gap-2 rounded-md border px-2.5 py-1 text-sm hover:bg-muted has-checked:border-foreground/40 has-checked:bg-muted',
					collapsed && index >= firstTagRow.count && 'invisible',
				]}>
					<input
						type="checkbox"
						name="tag"
						value={tag}
						checked={selectedTags.includes(tag)}
						onchange={(event) => onTagToggle(tag, event.currentTarget.checked)}
						class="size-4 shrink-0 accent-primary"
					/>
					<span class="min-w-0 wrap-anywhere">{tag}</span>
				</label>
			{/each}
		</div>
	</div>
</fieldset>
