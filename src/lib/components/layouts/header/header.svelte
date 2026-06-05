<script lang="ts">
	import * as NavMenu from '$lib/components/ui/navigation-menu/index';
	import { page } from '$app/state';
	import { MediaQuery } from 'svelte/reactivity';
	import * as Popover from '$lib/components/ui/popover';
	import Separator from '$lib/components/ui/separator/separator.svelte';
	import Toggle from '$lib/components/ui/toggle/toggle.svelte';
	import MoonStar from '@lucide/svelte/icons/moon-star';
	import Sun from '@lucide/svelte/icons/sun';
	import { onMount } from 'svelte';
	import { is } from 'valibot';

	type assoc = {
		[key: string]: string;
	};

	let tabs = [
		{ title: 'Home', url: '/' },
		{ title: 'About', url: '/about' },
		{ title: 'Contacts', url: '/contacts' },
		{ title: 'Ask', url: '/ask' },
		{ title: 'Blogs', url: '/blog' }
	];

	let hasMouse = new MediaQuery('(hover: hover) and (pointer: fine)');
	let clicked = $state(false);

	function clickState() {
		!clicked ? (clicked = true) : (clicked = false);
		return;
	}

	let isDark = $state(false);
	onMount(() => {
		const storedTheme = localStorage.getItem('theme');
		const osPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
		if (storedTheme === 'dark' || (!storedTheme && osPrefersDark)) {
			isDark = true;
			document.documentElement.classList.add('dark');
		} else {
			isDark = false;
			document.documentElement.classList.remove('dark');
		}
	});

	function toggleTheme() {
		// isDark = !isDark;

		if (isDark) {
			document.documentElement.classList.add('dark');
			localStorage.setItem('theme', 'dark');
		} else {
			document.documentElement.classList.remove('dark');
			localStorage.setItem('theme', 'light');
		}
	}
</script>

<div class="sticky top-0 z-50">
	<NavMenu.Root
		class="mx-4 flex h-16 max-w-full justify-start border-b border-border bg-background/80 backdrop-blur-md md:justify-center "
	>
		<NavMenu.List class="min-w-full">
			{#if hasMouse.current}
				{#each tabs as tabItem}
					{@const isActive = page.url.pathname === tabItem.url}
					<a href={tabItem.url} aria-current={page.url.pathname === tabItem.url}>
						<NavMenu.Item
							class={[
								'cursor-pointer border border-background/10 px-6 py-4 text-sm font-medium text-muted-foreground transition-all duration-300 hover:border-accent hover:bg-accent hover:text-accent-foreground md:border-4',
								isActive ? 'border-4 border-b-accent' : ''
							]}
						>
							<NavMenu.Link>
								{#snippet child()}{tabItem.title}{/snippet}
							</NavMenu.Link>
						</NavMenu.Item>
					</a>
				{/each}
			{:else}
				<Popover.Root>
					<Popover.Trigger
						class="h-12 w-12 rounded-2xl border transition-all {clicked ? 'rotate-90' : 'rotate-0'}"
						onclick={clickState}
					>
						☰
					</Popover.Trigger>
					<Popover.Content>
						<div class="grid gap-4">
							<div class="space-y-2">
								<h4 class="grid-cols-3 text-xl leading-none font-medium">Navigation</h4>
							</div>
							<Separator class="my-2"></Separator>
							<ul class="grid w-full grid-cols-3 gap-2">
								{#each tabs as tabItem}
									{@const isActive = page.url.pathname === tabItem.url}
									<a href={tabItem.url} class="col-span-3 h-8 text-lg">
										<li class="m-auto gap-4 {isActive ? 'bg-accent/20' : ''}">
											{tabItem.title}
										</li>
									</a>
								{/each}
							</ul>
						</div>
					</Popover.Content>
				</Popover.Root>
			{/if}

			<Toggle bind:pressed={isDark} onPressedChange={toggleTheme} class="ml-8">
				{#if isDark}
					<MoonStar />
				{:else}
					<Sun />
				{/if}
			</Toggle>
		</NavMenu.List>
	</NavMenu.Root>
</div>
