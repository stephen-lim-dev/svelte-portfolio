<script lang="ts">
	import { Badge } from '$lib/components/ui/badge';
	import SvelteMarkdown from '@humanspeak/svelte-markdown';
	import Separator from '$lib/components/ui/separator/separator.svelte';
	let { post } = $props();

	let timeFormat = new Intl.DateTimeFormat('en-US', {
		timeZone: 'Asia/Manila',
		year: 'numeric',
		month: 'long',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit'
	});
</script>

<article class="container mx-auto my-4 max-w-3xl rounded-2xl border-y px-4 py-12 md:px-6">
	<div class="relative h-48 w-full">
		<img
			src={post.preview_image ??
				'https://res.cloudinary.com/drpcsj6cb/image/upload/t_page_optimize_image/samples/landscapes/nature-mountains.jpg'}
			alt="Banner image for {post.blog_title}"
			class="absolute inset-0 h-full w-full object-cover"
		/>
		<div class="absolute inset-0 bg-linear-to-t from-background to-background/25"></div>
	</div>
	<header class="my space-y-4 border-b py-4">
		<div class="flex gap-2">
			{#each post.categories as cat}
				<Badge variant="default" class="px-4">{cat}</Badge>
			{/each}
		</div>
		<h1 class="text-4xl font-bold tracking-tight lg:text-3xl">
			<SvelteMarkdown source={post.blog_title}></SvelteMarkdown>
		</h1>
	</header>
	{#if post.blog_author}
		<p class="my-4 text-muted-foreground italic">
			Published by {post.blog_author}
		</p>
	{/if}
	<Separator class="mb-4"></Separator>
	<main
		class="prose prose-lg max-w-none text-justify dark:prose-invert [&>blockquote]:border-x [&>blockquote]:pr-4 md:[&>blockquote]:border-none md:[&>blockquote]:px-0"
	>
		<SvelteMarkdown source={post.blog_content}></SvelteMarkdown>
	</main>
	<Separator class="my-4"></Separator>
	<p class="text-right text-muted-foreground italic">
		Published on {timeFormat.format(new Date(post.created_at).getTime())}
	</p>
</article>
