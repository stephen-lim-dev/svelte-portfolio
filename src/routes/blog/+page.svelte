<script lang="ts">
	import Section from '$lib/components/layouts/section/section.svelte';
	import SvelteMarkdown from '@humanspeak/svelte-markdown';
	import Badge from '$lib/components/ui/badge/badge.svelte';
	import type { PageProps } from './$types';
	import Separator from '$lib/components/ui/separator/separator.svelte';
	import UnfoldVertical from '@lucide/svelte/icons/unfold-vertical';
	import FoldVertical from '@lucide/svelte/icons/fold-vertical';
	import { MediaQuery } from 'svelte/reactivity';
	import Checkbox from '$lib/components/ui/checkbox/checkbox.svelte';
	import { array } from 'zod';

	let { data }: PageProps = $props();

	let categories = $derived(data.tags?.map((element) => element.tags) || []);

	let selectedCat = $state([]);

	let sampleBlog = [
		{
			slug: 'tech-money',
			blog_title: 'Title',
			blog_short_desc:
				"Normally I'd consider React (and its Next.js meta-framework), sometimes Vue (Nuxt), but somehow I ended up with Svelte (SvelteKit).",
			blog_content: 'content',
			categories: ['Tech', 'Gaming', 'Money'],
			isHidden: false,
			preview_image:
				'https://thumbs.dreamstime.com/b/time-change-above-mountain-river-forest-day-night-concept-beautiful-nature-scenery-autumn-spruce-trees-shore-synevyr-154708434.jpg',
			images: ['']
		},
		{
			slug: 'tech-blade',
			blog_title: 'Title 2',
			blog_short_desc: '~~Description~~ *2*',
			blog_content: 'content',
			categories: ['Money', 'Gaming'],
			isHidden: false,
			preview_image:
				'https://res.cloudinary.com/drpcsj6cb/image/upload/v1780489260/samples/landscapes/nature-mountains.jpg',
			images: ['']
		},
		{
			slug: 'technoblade',
			blog_title: 'Title 3',
			blog_short_desc: '~~Description~~ *3*',
			blog_content: 'content',
			categories: ['Life'],
			isHidden: false,
			preview_image: 'link/to',
			images: ['']
		}
	];

	let usePreviews = $derived(data.previews ?? []);

	let hasMouse = new MediaQuery('(hover: hover) and (pointer: fine)');

	let isOpen = $state(hasMouse.current);

	let filteredBlog = $derived(
		usePreviews?.filter((blog) => {
			if (selectedCat.length === 0) {
				return true;
			}

			return blog.categories.some((cat: any) => selectedCat.includes(cat));
		})
	);
</script>

<svelte:head>
	<title>Blogs</title>
</svelte:head>

<Section class="border-y py-4">
	<div>
		<h1 class="mx-4 text-2xl">Blog Area</h1>
		<h2 class="mx-4 text-xl text-muted-foreground">
			You can read about my thoughts on things here.
		</h2>
	</div>
</Section>
<Section class="justify-start border-y py-4">
	<!-- A 2-column CSS Grid: 1 column for the sidebar, 3 for the main content -->
	<div class="grid grid-cols-1 gap-8 pr-4 md:grid-cols-4">
		<!-- Left: Sidebar / Category Sort -->
		<aside class="border-r-none col-span-1 pl-4 md:border-r md:px-4">
			<!-- // Step 1: Iterate over available categories using an #each block here -->
			<details class="cursor-pointer rounded-2xl border-y p-4" bind:open={isOpen}>
				<summary class="list-none">
					<h2
						class=" border-y-0 p-2 text-lg font-semibold transition-all duration-300 hover:bg-accent md:border-y"
					>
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
							<!-- <input
								type="checkbox"
								bind:group={selectedCat}
								value={cat}
							/> -->
							<Checkbox
								id={cat}
								value={cat}
								checked={selectedCat.includes(cat)}
								onCheckedChange={(isChecked) => {
									if (isChecked) {
										selectedCat.push(cat);
									} else {
										selectedCat = selectedCat.filter((c) => c !== cat);
									}
								}}
								class="inline transition-all data-unchecked:hover:border-primary!"
							></Checkbox>
							<span
								class="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
							>
								{cat}
							</span>
						</label>
					{/each}
				</ul>
			</details>
		</aside>

		<!-- Right: Blog Entries -->
		<main class="flex max-h-screen flex-col gap-4 overflow-y-scroll pl-4 md:col-span-3 md:pl-0">
			<!-- // Step 2: Render your blog entry components or cards here based on the selected category -->
			{#each filteredBlog as blogpost}
				<a href="/blog/{blogpost.slug}">
					<div
						class="relative mx-auto flex flex-row-reverse overflow-hidden rounded-md border bg-card transition-all hover:border-secondary"
					>
						<div class="relative h-auto w-full">
							<img
								src={blogpost.preview_image}
								alt="Banner image for {blogpost.blog_title}"
								class="absolute inset-0 h-full w-full object-cover"
							/>
							<div class="absolute inset-0 bg-linear-to-r from-card to-transparent"></div>
						</div>
						<div class="relative z-10 w-full p-4">
							<h3 class="text-xl font-bold">
								<SvelteMarkdown source={blogpost.blog_title}></SvelteMarkdown>
							</h3>
							<div class="text-xs text-muted-foreground md:text-sm">
								<SvelteMarkdown source={blogpost.blog_short_desc} class="mt-2"></SvelteMarkdown>
							</div>
							<Separator class="my-2"></Separator>
							{#each blogpost.categories as badge}
								<Badge class="mx-2 px-2" variant="secondary">{badge}</Badge>
							{/each}
						</div>
					</div>
				</a>
			{/each}
		</main>
	</div>
</Section>
