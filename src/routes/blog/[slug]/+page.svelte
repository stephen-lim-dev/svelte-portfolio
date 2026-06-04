<script lang="ts">
	import * as Avatar from '$lib/components/ui/avatar';
	import { Badge } from '$lib/components/ui/badge';
	import { Separator } from '$lib/components/ui/separator';
	import SvelteMarkdown from '@humanspeak/svelte-markdown';
	let { data } = $props();

	let timeFormat = new Intl.DateTimeFormat('en-US', {
		timeZone: 'Asia/Manila',
		year: 'numeric',
		month: 'long',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit'
	});
</script>

<svelte:head>
	<title>Blog Entry:</title>
</svelte:head>

<article class="container mx-auto my-4 max-w-3xl rounded-2xl border-y px-4 py-12 md:px-6">
	<header class="my space-y-4 border-y py-4">
		<div class="flex gap-2">
			{#each data.post.categories as cat}
				<Badge variant="default" class="px-4">{cat}</Badge>
			{/each}
		</div>
		<h1 class="text-4xl font-bold tracking-tight lg:text-3xl">
			<SvelteMarkdown source={data.post.blog_title}></SvelteMarkdown>
		</h1>
	</header>
	{#if data.post.blog_author}
		<p class="my-4 text-muted-foreground italic">
			Published by {data.post.blog_author}
		</p>
	{/if}
	<Separator class="mb-4"></Separator>
	<main class="prose prose-lg max-w-none dark:prose-invert">
		<SvelteMarkdown source={data.post.blog_content}></SvelteMarkdown>
	</main>
	<Separator class="my-4"></Separator>
	<p class="text-right text-muted-foreground italic">
		Published on {timeFormat.format(new Date(data.post.created_at).getTime())}
	</p>
</article>
