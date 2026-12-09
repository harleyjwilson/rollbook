<script lang="ts">
	import { Moon, Sun } from '@lucide/svelte';
	import { ModeWatcher, mode, toggleMode } from 'mode-watcher';
	import Button from './ui/button/button.svelte';

	let { modeStorageKey }: { modeStorageKey: string } = $props();
</script>

<ModeWatcher {modeStorageKey} disableHeadScriptInjection disableTransitions={false} />

<Button onclick={toggleMode} aria-pressed={mode.current === 'dark'} variant="ghost" size="icon" class="relative cursor-pointer">
	<Sun
		aria-hidden="true"
		class="size-[1.2rem] scale-100 rotate-0 transition-transform motion-reduce:transition-none dark:scale-0 dark:-rotate-90"
	/>
	<Moon
		aria-hidden="true"
		class="absolute size-[1.2rem] scale-0 rotate-90 transition-transform motion-reduce:transition-none dark:scale-100 dark:rotate-0"
	/>
	<span class="sr-only">Dark mode</span>
</Button>
