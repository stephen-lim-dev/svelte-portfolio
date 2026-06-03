<script lang="ts">
	import Section from '$lib/components/layouts/section/section.svelte';
	import SvelteMarkdown from '@humanspeak/svelte-markdown';
	import Badge from '$lib/components/ui/badge/badge.svelte';
	import type { PageProps } from './$types';
	import Separator from '$lib/components/ui/separator/separator.svelte';
	import UnfoldVertical from '@lucide/svelte/icons/unfold-vertical';
	import FoldVertical from '@lucide/svelte/icons/fold-vertical';
	import { MediaQuery } from 'svelte/reactivity';

	let { data }: PageProps = $props();

	let categories: string[] = ['Tech', 'Life', 'Gaming'];
	let selectedCat = $state([]);

	let sampleBlog = [
		{
			slug: 'tech-money',
			blog_title: 'Title',
			blog_short_desc: '~~Description~~',
			blog_content: 'content',
			categories: ['Tech', 'Gaming', 'Money'],
			isHidden: false
		},
		{
			slug: 'tech-blade',
			blog_title: 'Title 2',
			blog_short_desc: '~~Description~~ *2*',
			blog_content: 'content',
			categories: ['Money', 'Gaming'],
			isHidden: false
		},
		{
			slug: 'technoblade',
			blog_title: 'Title 3',
			blog_short_desc: '~~Description~~ *3*',
			blog_content: 'content',
			categories: ['Life'],
			isHidden: false
		}
	];

	let hasMouse = new MediaQuery('(hover: hover) and (pointer: fine)');

	let isOpen = $state(hasMouse.current);

	let filteredBlog = $derived(
		sampleBlog.filter((blog) => {
			if (selectedCat.length === 0) {
				return true;
			}

			return blog.categories.some((cat) => selectedCat.includes(cat));
		})
	);
</script>

<svelte:head>
	<title>Blogs</title>
</svelte:head>

<Section class="border-y py-4">
	<div>
		<h1 class="text-2xl">Blog Area</h1>
		<h2 class="mx-4 text-xl text-muted-foreground">
			You can read about my thoughts on things here.
		</h2>
	</div>
</Section>
<Section class="border-y py-4">
	<!-- A 2-column CSS Grid: 1 column for the sidebar, 3 for the main content -->
	<div class="grid grid-cols-1 gap-8 md:grid-cols-4">
		<!-- Left: Sidebar / Category Sort -->
		<aside class="col-span-1 border-r px-16 md:px-4">
			<!-- // Step 1: Iterate over available categories using an #each block here -->
			<details class="cursor-pointer rounded-2xl border p-4" bind:open={isOpen}>
				<summary class="list-none">
					<h2 class="rounded-2xl border p-2 text-lg font-semibold transition-all hover:bg-accent">
						{#if !isOpen}
							<UnfoldVertical class="inline" />
						{:else}
							<FoldVertical class="inline" />
						{/if}
						Sort by category:
					</h2>
					<Separator class="my-4"></Separator>
				</summary>

				<ul class="flex flex-col items-start space-y-2 text-muted-foreground">
					{#each categories as cat}
						<label>
							<input type="checkbox" bind:group={selectedCat} value={cat} />
							{cat}
						</label>
					{/each}
				</ul>
			</details>
		</aside>

		<!-- Right: Blog Entries -->
		<main class="space-y-6 md:col-span-3">
			<!-- // Step 2: Render your blog entry components or cards here based on the selected category -->
			{#each filteredBlog as blogpost}
				<a href="/blog/{blogpost.slug}">
					<div class="rounded-md border p-4">
						<h3 class="text-xl font-bold">{blogpost.blog_title}</h3>
						<SvelteMarkdown source={blogpost.blog_short_desc} class="mt-2 text-muted-foreground"
						></SvelteMarkdown>
						<Separator class="my-2"></Separator>
						{#each blogpost.categories as badge}
							<Badge class="mx-2 px-2" variant="secondary">{badge}</Badge>
						{/each}
					</div>
				</a>
			{/each}
		</main>
	</div>
</Section>
