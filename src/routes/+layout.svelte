<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import Header from '$lib/components/layouts/header/header.svelte';
	import Footer from '$lib/components/layouts/footer/footer.svelte';
	import { page } from '$app/state';
	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<Header />
<div class="min-h-screen bg-background">
	{#key page.url.pathname}
		{@render children()}
	{/key}
</div>
<Footer />
