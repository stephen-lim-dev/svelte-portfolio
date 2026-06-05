<script lang="ts">
	import Article from '$lib/components/layouts/article/article.svelte';
	let { data } = $props();
</script>

<svelte:head>
	<title>{data.post.blog_title}</title>
</svelte:head>

<Article post={data.post}></Article>
