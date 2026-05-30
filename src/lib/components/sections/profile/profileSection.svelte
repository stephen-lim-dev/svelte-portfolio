<script lang="ts">
	import { onMount } from 'svelte';
	import * as Avatar from '$lib/components/ui/avatar';
	import fadeBackground from '$lib/assets/images/fadeBackground.jpg';
	import Section from '$lib/components/layouts/section/section.svelte';
	import Skeleton from '$lib/components/ui/skeleton/skeleton.svelte';

	let quotes: string[] = [];
	let sessionQuote = $state('');
	onMount(async () => {
		try {
			const response = await fetch('/technobladeQuotes.txt');
			const rawText = await response.text();

			quotes = rawText.split('\n');
		} catch (error) {
			console.error('Failed to load quotes:', error);
		}
		if (quotes.length !== 0) {
			let quotePicker = Math.round(Math.random() * quotes.length);
			sessionQuote = quotes[quotePicker];
		}
	});
</script>

<!--
- this file controls the profile section of the main page 
-->
<Section class="items-stretch md:flex-row-reverse">
	<div
		class="relative flex min-w-screen flex-1 flex-col justify-center bg-cover bg-center md:min-w-0"
		style="background-image:url({fadeBackground});"
	>
		<div
			class="absolute inset-0 bg-linear-to-t from-background to-transparent md:bg-linear-to-r"
		></div>
		<div class="relative z-10 flex justify-center p-8 md:justify-start">
			<Avatar.Root class="h-48 w-48">
				<Avatar.Image src="/pfp.webp" alt="Profile Bearer" class="border-4 border-accent" />
				<Avatar.Fallback>Loading...</Avatar.Fallback>
			</Avatar.Root>
		</div>
	</div>
	<div class="mx-4 min-w-0 flex-1 pt-4 md:ml-8 md:pt-8">
		<h1 class="text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
			Hi, I'm <span class="text-primary">Stephen Lim</span>
		</h1>
		<p class="pb-4 text-sm text-muted-foreground">
			...also goes by <span class="font-serif text-accent-foreground">Terra</span> and
			<span class="font-serif text-accent-foreground">TerraDreams</span>
		</p>
		<p class="max-w-xl text-lg text-foreground">
			A Backend-focused developer specializing in <span class="font-mono">Svelte</span>
			and <span class="font-mono">Laravel</span> web applications.
		</p>
		<blockquote
			class="my-6 flex flex-col border-x-2 text-sm text-muted-foreground md:flex-row md:border-e-0 md:ps-6"
			cite=""
		>
			<svg
				class="text-heading mb-4 h-9 w-9 self-center md:self-start"
				aria-hidden="true"
				xmlns="http://www.w3.org/2000/svg"
				width="24"
				height="24"
				fill="none"
				viewBox="0 0 24 24"
				><path
					stroke="currentColor"
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M10 11V8a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1Zm0 0v2a4 4 0 0 1-4 4H5m14-6V8a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1Zm0 0v2a4 4 0 0 1-4 4h-1"
				/></svg
			>
			<div class="flex min-h-24 min-w-full flex-col justify-between">
				<div class="flex flex-col items-center italic">
					{#if sessionQuote === ''}
						<Skeleton class="mb-2 h-4 w-32 md:w-lg"></Skeleton>
						<Skeleton class="h-4 w-16 md:w-md"></Skeleton>
					{:else}
						{sessionQuote ?? 'Say it with me. Not. Even. Close.'}
					{/if}
				</div>
				<p class="md:text-end">- Technoblade, Minecraft Content Creator</p>
			</div>
		</blockquote>
	</div>
</Section>

<!-- 		images side
 -->
