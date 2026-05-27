<script lang="ts">
	import * as NavMenu from '$lib/components/ui/navigation-menu/index';
	import { page } from '$app/state';
	type assoc = {
		[key: string]: string;
	};

	let tabs = [
		{ title: 'Home', url: '/' },
		{ title: 'About', url: '/about' },
		{ title: 'Contacts', url: '/contacts' },
		{ title: 'Ask', url: '/ask' }
	];
</script>

<div class="sticky top-0 z-50">
	<NavMenu.Root class=" max-w-full border-b border-border bg-background/80 backdrop-blur-md">
		<NavMenu.List class="flex justify-center md:gap-4">
			{#each tabs as tabItem}
				{@const isActive = page.url.pathname === tabItem.url}
				<a href={tabItem.url} aria-current={page.url.pathname === tabItem.url}>
					<NavMenu.Item
						class={[
							'cursor-pointer border-4 border-background/80 px-6 py-2 text-sm font-medium text-muted-foreground transition-all duration-300 hover:border-accent hover:bg-accent hover:text-accent-foreground',
							isActive ? 'border-b-accent' : ''
						]}
					>
						<NavMenu.Link>
							{#snippet child()}{tabItem.title}{/snippet}
						</NavMenu.Link>
					</NavMenu.Item>
				</a>
			{/each}
		</NavMenu.List>
	</NavMenu.Root>
</div>
